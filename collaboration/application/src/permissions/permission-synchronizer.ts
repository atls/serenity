import type { EntityManager }          from '@mikro-orm/core'
import type { OnApplicationBootstrap } from '@nestjs/common'
import type { OnModuleDestroy }        from '@nestjs/common'

import type { Role }                   from './relations.js'

import { IsolationLevel }              from '@mikro-orm/core'
import { MikroORM }                    from '@mikro-orm/core'
import { Inject }                      from '@nestjs/common'
import { Injectable }                  from '@nestjs/common'
import { Logger }                      from '@nestjs/common'

import { ProjectStatus }               from '@collaboration/domain'
import { Chat }                        from '@collaboration/persistence'
import { Discussion }                  from '@collaboration/persistence'
import { Project }                     from '@collaboration/persistence'
import { Reply }                       from '@collaboration/persistence'

import { KetoRelations }               from './keto-relations.js'
import { ProfileRoles }                from './profile-roles.js'
import { marketplaceRole }             from './relations.js'
import { projectOwner }                from './relations.js'
import { orderRelations }              from './relations.js'

@Injectable()
export class PermissionSynchronizer implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly logger = new Logger(PermissionSynchronizer.name)

  private timer?: ReturnType<typeof setTimeout>

  private active?: Promise<void>

  private stopped = false

  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(ProfileRoles) private readonly profiles: ProfileRoles,
    @Inject(KetoRelations) private readonly keto: KetoRelations
  ) {}

  onApplicationBootstrap() {
    if (this.keto.configured) this.schedule(0)
  }

  async onModuleDestroy() {
    this.stopped = true
    clearTimeout(this.timer)
    await this.active
  }

  async ensureRole(user: string, expected: Role) {
    return this.confirm(async () => {
      const roles = await this.profiles.read([user])
      if (roles.get(user) !== expected) return false
      await this.keto.ensure(marketplaceRole(user, expected))
      return true
    })
  }

  async draftCreated(id: string) {
    await this.confirm(async (em) => {
      const draft = await em.findOne(
        Project,
        { id, status: ProjectStatus.draft },
        { fields: ['id', 'customerId'] }
      )
      if (!draft) return false
      const roles = await this.profiles.read([draft.customerId])
      if (roles.get(draft.customerId) !== 'customer') return false
      await this.keto.ensure(projectOwner(draft))
      return true
    })
  }

  async published(id: string) {
    await this.confirm(async (em) => {
      const project = await em.findOne(Project, { id, status: ProjectStatus.published })
      if (!project) return false
      const roles = await this.profiles.read([project.customerId])
      if (roles.get(project.customerId) !== 'customer') return false
      const relations = orderRelations(roles, [project], [], [], [])
      await this.keto.include(relations.filter((row) => row.namespace === 'Project'))
      return true
    })
  }

  async replyCreated(id: string) {
    return this.confirm(async (em) => {
      const reply = await em.findOne(Reply, { id }, { populate: ['discussion'] })
      if (!reply) return false
      const project = await em.findOne(Project, { id: reply.projectId })
      const thread = reply.discussion
      if (thread.customerId !== project?.customerId || thread.specialistId !== reply.specialistId)
        return false
      const roles = await this.profiles.read([project.customerId, reply.specialistId])
      if (
        roles.get(project.customerId) !== 'customer' ||
        roles.get(reply.specialistId) !== 'specialist'
      )
        return false
      const relations = orderRelations(roles, [project], [reply], [thread], [])
      await this.keto.include(
        relations.filter((row) => row.namespace === 'Discussion' || row.namespace === 'Reply')
      )
      return true
    })
  }

  async refresh() {
    return this.orm.em.fork().transactional(
      async (em) => {
        // Only one replica may read and publish the projection at a time.
        const lock: { acquired: boolean } = await em
          .getConnection()
          .execute(
            "select pg_try_advisory_xact_lock(hashtext('serenity:permissions')) as acquired",
            [],
            'get',
            em.getTransactionContext()
          )
        if (!lock.acquired) return false
        const roles = await this.profiles.read()
        const projects = await em.find(
          Project,
          {},
          { fields: ['id', 'customerId', 'selectedReplyId', 'status'] }
        )
        const replies = await em.find(
          Reply,
          {},
          { fields: ['id', 'projectId', 'specialistId', 'status', 'discussion'] }
        )
        const discussions = await em.find(
          Discussion,
          {},
          { fields: ['id', 'customerId', 'specialistId'] }
        )
        const chats = await em.find(
          Chat,
          {},
          { fields: ['discussionId', 'customerId', 'specialistId'] }
        )
        await this.keto.synchronize(
          orderRelations(
            roles,
            projects,
            replies.map((reply) => ({
              ...reply,
              discussionId: reply.discussion.id,
            })),
            discussions,
            chats
          )
        )
        return true
      },
      { isolationLevel: IsolationLevel.REPEATABLE_READ }
    )
  }

  private async confirm(apply: (em: EntityManager) => Promise<boolean>) {
    if (!this.keto.configured) return false
    try {
      return await this.orm.em.fork().transactional(
        async (em) => {
          const connection = em.getConnection()
          await connection.execute(
            "set local lock_timeout = '3s'",
            [],
            'run',
            em.getTransactionContext()
          )
          await connection.execute(
            "select pg_advisory_xact_lock(hashtext('serenity:permissions'))",
            [],
            'get',
            em.getTransactionContext()
          )
          return apply(em)
        },
        { isolationLevel: IsolationLevel.READ_COMMITTED }
      )
    } catch {
      this.logger.warn('Permission update pending reconciliation')
      return false
    }
  }

  private schedule(delay: number) {
    if (this.stopped) return
    this.timer = setTimeout(() => {
      this.active = this.refresh()
        .then(() => {
          this.schedule(15000)
        })
        .catch((error: unknown) => {
          const reason = error instanceof Error ? error.name : 'Error'
          this.logger.warn(
            `Permission synchronization failed (${reason}), retrying from current records`
          )
          this.schedule(5000)
        })
    }, delay)
    this.timer.unref()
  }
}

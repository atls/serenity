import type { OnApplicationBootstrap } from '@nestjs/common'
import type { OnModuleDestroy }        from '@nestjs/common'

import { IsolationLevel }              from '@mikro-orm/core'
import { MikroORM }                    from '@mikro-orm/core'
import { Inject }                      from '@nestjs/common'
import { Injectable }                  from '@nestjs/common'
import { Logger }                      from '@nestjs/common'

import { Chat }                        from '@collaboration/persistence'
import { Discussion }                  from '@collaboration/persistence'
import { Project }                     from '@collaboration/persistence'
import { Reply }                       from '@collaboration/persistence'

import { KetoRelations }               from './keto-relations.js'
import { ProfileRoles }                from './profile-roles.js'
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

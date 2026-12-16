import type { Snapshot }      from '@collaboration/application'
import type { Snapshots }     from '@collaboration/application'
import type { EntityManager } from '@mikro-orm/core'

import { IsolationLevel }     from '@mikro-orm/core'
import { MikroORM }           from '@mikro-orm/core'
import { Inject }             from '@nestjs/common'
import { Injectable }         from '@nestjs/common'

import { Chat }               from '@collaboration/persistence'
import { Discussion }         from '@collaboration/persistence'
import { Project }            from '@collaboration/persistence'
import { Reply }              from '@collaboration/persistence'

@Injectable()
export class PostgresSnapshot implements Snapshots {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async role(apply: () => Promise<boolean>) {
    return this.locked(apply)
  }

  async chat(id: string, apply: Parameters<Snapshots['chat']>[1]) {
    return this.locked(async (em) => {
      const chat = await em.findOne(Chat, { id })
      if (!chat) return false
      const discussion = await em.findOne(Discussion, { id: chat.discussionId })
      if (!discussion) return false
      return apply(chat, discussion)
    })
  }

  async order(id: string, replyId: string | undefined, apply: Parameters<Snapshots['order']>[2]) {
    return this.locked(async (em) => {
      const project = await em.findOne(
        Project,
        { id },
        { fields: ['id', 'customerId', 'selectedReplyId', 'status'] }
      )
      if (!project) return false
      const target = replyId ?? project.selectedReplyId
      if (!target) return apply({ projects: [project], replies: [], discussions: [] })
      const reply = await em.findOne(
        Reply,
        { id: target, projectId: id },
        { populate: ['discussion'] }
      )
      if (!reply) return false
      return apply({
        projects: [project],
        replies: [
          {
            id: reply.id,
            projectId: id,
            specialistId: reply.specialistId,
            status: reply.status,
            discussionId: reply.discussion.id,
          },
        ],
        discussions: [reply.discussion],
      })
    })
  }

  async publish(apply: (state: Snapshot) => Promise<void>) {
    return this.orm.em.fork().transactional(
      async (em) => {
        const lock: { acquired: boolean } = await em
          .getConnection()
          .execute(
            "select pg_try_advisory_xact_lock(hashtext('serenity:permissions')) as acquired",
            [],
            'get',
            em.getTransactionContext()
          )
        if (!lock.acquired) return false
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

        await apply({
          projects,
          replies: replies.map((row) => ({
            id: row.id,
            status: row.status,
            projectId: row.projectId,
            specialistId: row.specialistId,
            discussionId: row.discussion.id,
          })),
          discussions,
          chats,
        })
        return true
      },
      { isolationLevel: IsolationLevel.REPEATABLE_READ }
    )
  }

  private async locked(apply: (em: EntityManager) => Promise<boolean>) {
    return this.orm.em.fork().transactional(
      async (em) => {
        const connection = em.getConnection()
        const transaction = em.getTransactionContext()
        await connection.execute("set local lock_timeout = '3s'", [], 'run', transaction)
        await connection.execute(
          "select pg_advisory_xact_lock(hashtext('serenity:permissions'))",
          [],
          'get',
          transaction
        )
        return apply(em)
      },
      { isolationLevel: IsolationLevel.READ_COMMITTED }
    )
  }
}

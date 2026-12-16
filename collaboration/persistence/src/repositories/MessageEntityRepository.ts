import { MikroORM }                   from '@mikro-orm/core'
import { Inject }                     from '@nestjs/common'
import { Injectable }                 from '@nestjs/common'

import { Message as Aggregate }       from '@collaboration/domain'

import { Message }                    from '../entities/index.js'
import { Discussion }                 from '../entities/index.js'
import { DomainEventPublisher }       from '../events/index.js'
import { MessageEntityNotFoundError } from './errors/message-entity-not-found.error.js'

@Injectable()
export class MessageEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    const row = await em.findOne(Message, { id })
    if (!row) throw new MessageEntityNotFoundError(id)
    return this.toAggregate(row)
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    if (root.isDeleted()) {
      await em.nativeDelete(Message, { id: root.id })
    } else {
      const row = (await em.findOne(Message, { id: root.id })) ?? new Message()
      Object.assign(row, {
        id: root.id,
        version: root.version,
        authorId: root.authorId,
        content: root.content,
        read: root.read,
        discussion: root.discussionId ? em.getReference(Discussion, root.discussionId) : null,
        sendDate: root.sendDate == null ? null : new Date(root.sendDate),
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }

  private toAggregate(row: Message): Aggregate {
    return Object.assign(
      new Aggregate(row.id, row.discussion?.id ?? '', row.authorId, row.content),
      {
        version: row.version,
        authorId: row.authorId,
        content: row.content,
        read: row.read,
        discussionId: row.discussion?.id,
        sendDate: row.sendDate?.getTime() ?? null,
      }
    )
  }
}

import { MikroORM }                from '@mikro-orm/core'
import { Inject }                  from '@nestjs/common'
import { Injectable }              from '@nestjs/common'

import { Chat as Aggregate }       from '@collaboration/domain'

import { Chat }                    from '../entities/index.js'
import { DomainEventPublisher }    from '../events/index.js'
import { ChatEntityNotFoundError } from './errors/chat-entity-not-found.error.js'

@Injectable()
export class ChatEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const em = this.orm.em.fork()
    const row = await em.findOne(Chat, { id })
    if (!row) throw new ChatEntityNotFoundError(id)
    return this.toAggregate(row)
  }

  async getByParticipants(customerId: string, specialistId: string): Promise<Aggregate | null> {
    const row = await this.orm.em.fork().findOne(Chat, { customerId, specialistId })
    return row ? this.toAggregate(row) : null
  }

  private toAggregate(row: Chat): Aggregate {
    return Object.assign(new Aggregate(row.id), {
      version: row.version,
      customerId: row.customerId,
      specialistId: row.specialistId,
      discussionId: row.discussionId,
    })
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork()
    if (root.isDeleted()) {
      await em.nativeDelete(Chat, { id: root.id })
    } else {
      const row = (await em.findOne(Chat, { id: root.id })) ?? new Chat()
      Object.assign(row, {
        id: root.id,
        version: root.version,
        customerId: root.customerId,
        specialistId: root.specialistId,
        discussionId: root.discussionId,
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }
}

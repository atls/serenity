import { MikroORM }                      from '@mikro-orm/core'
import { Inject }                        from '@nestjs/common'
import { Injectable }                    from '@nestjs/common'

import { Discussion as Aggregate }       from '@collaboration/domain'

import { Discussion }                    from '../entities/index.js'
import { DomainEventPublisher }          from '../events/index.js'
import { DiscussionEntityNotFoundError } from './errors/discussion-entity-not-found.error.js'

@Injectable()
export class DiscussionEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    const row = await em.findOne(Discussion, { id })
    if (!row) throw new DiscussionEntityNotFoundError(id)
    return this.toAggregate(row)
  }

  async getByParticipants(customerId: string, specialistId: string): Promise<Aggregate | null> {
    const row = await this.orm.em
      .fork({ keepTransactionContext: true })
      .findOne(Discussion, { customerId, specialistId })
    return row ? this.toAggregate(row) : null
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    if (root.isDeleted()) {
      await em.nativeDelete(Discussion, { id: root.id })
    } else {
      const row = (await em.findOne(Discussion, { id: root.id })) ?? new Discussion()
      Object.assign(row, {
        id: root.id,
        version: root.version,
        specialistId: root.specialistId,
        customerId: root.customerId,
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }

  private toAggregate(row: Discussion): Aggregate {
    return Object.assign(new Aggregate(row.id), {
      version: row.version,
      specialistId: row.specialistId,
      customerId: row.customerId,
    })
  }
}

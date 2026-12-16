import { MikroORM }                  from '@mikro-orm/core'
import { Inject }                    from '@nestjs/common'
import { Injectable }                from '@nestjs/common'

import { Review as Aggregate }       from '@collaboration/domain'

import { Review }                    from '../entities/index.js'
import { DomainEventPublisher }      from '../events/index.js'
import { ReviewEntityNotFoundError } from './errors/review-entity-not-found.error.js'

@Injectable()
export class ReviewEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    const row = await em.findOne(Review, { id })
    if (!row) throw new ReviewEntityNotFoundError(id)
    return this.toAggregate(row)
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    if (root.isDeleted()) {
      await em.nativeDelete(Review, { id: root.id })
    } else {
      const row = (await em.findOne(Review, { id: root.id })) ?? new Review()
      Object.assign(row, {
        id: root.id,
        version: root.version,
        projectId: root.projectId,
        replyId: root.replyId,
        specialistId: root.specialistId,
        customerId: root.customerId,
        rating: root.rating,
        comment: root.comment,
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }

  private toAggregate(row: Review): Aggregate {
    return Object.assign(new Aggregate(row.id), {
      version: row.version,
      projectId: row.projectId,
      replyId: row.replyId,
      specialistId: row.specialistId,
      customerId: row.customerId,
      rating: row.rating,
      comment: row.comment,
    })
  }
}

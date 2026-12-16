import { MikroORM }                 from '@mikro-orm/core'
import { Inject }                   from '@nestjs/common'
import { Injectable }               from '@nestjs/common'

import { Reply as Aggregate }       from '@collaboration/domain'

import { Reply }                    from '../entities/index.js'
import { Discussion }               from '../entities/index.js'
import { DomainEventPublisher }     from '../events/index.js'
import { ReplyEntityNotFoundError } from './errors/reply-entity-not-found.error.js'

@Injectable()
export class ReplyEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string | null | undefined): Promise<Aggregate> {
    if (!id) throw new ReplyEntityNotFoundError(id ?? '')
    const em = this.orm.em.fork({ keepTransactionContext: true })
    const row = await em.findOne(Reply, { id })
    if (!row) throw new ReplyEntityNotFoundError(id)
    return this.toAggregate(row)
  }

  async findByProjectAndSpecialist(projectId: string, specialistId: string) {
    const row = await this.orm.em
      .fork({ keepTransactionContext: true })
      .findOne(Reply, { projectId, specialistId })
    return row ? this.toAggregate(row) : null
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    if (root.isDeleted()) {
      await em.nativeDelete(Reply, { id: root.id })
    } else {
      const row = (await em.findOne(Reply, { id: root.id })) ?? new Reply()
      Object.assign(row, {
        id: root.id,
        version: root.version,
        projectId: root.projectId,
        specialistId: root.specialistId,
        status: root.status,
        discussion: em.getReference(Discussion, root.discussionId),
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }

  private toAggregate(row: Reply): Aggregate {
    return Object.assign(new Aggregate(row.id), {
      version: row.version,
      projectId: row.projectId,
      specialistId: row.specialistId,
      status: row.status,
      discussionId: row.discussion.id,
    })
  }
}

import type { PostgreSqlDriver }   from '@mikro-orm/postgresql'

import { MikroORM }                from '@mikro-orm/core'
import { Inject }                  from '@nestjs/common'
import { Injectable }              from '@nestjs/common'

import { Specialist as Aggregate } from '@collaboration/domain'

import { Specialist }              from '../entities/index.js'
import { DomainEventPublisher }    from '../events/index.js'

@Injectable()
export class SpecialistEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM<PostgreSqlDriver>,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    let row = await em.findOne(Specialist, { id })
    if (!row) {
      await em.execute('insert into specialist (id) values (?) on conflict (id) do nothing', [id])
      row = await em.findOneOrFail(Specialist, { id })
    }
    return this.toAggregate(row)
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    if (root.isDeleted()) {
      await em.nativeDelete(Specialist, { id: root.id })
    } else {
      const row = (await em.findOne(Specialist, { id: root.id })) ?? new Specialist()
      Object.assign(row, {
        id: root.id,
        version: root.version,
        description: root.description,
        rating: root.rating,
        reviewCount: root.reviewCount,
        completedProjects: root.completedProjects,
        interaction: root.interaction,
        specialisation: root.specialisation,
        account: root.account,
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }

  private toAggregate(row: Specialist): Aggregate {
    return Object.assign(new Aggregate(row.id), {
      version: row.version,
      description: row.description,
      rating: row.rating,
      reviewCount: row.reviewCount,
      completedProjects: row.completedProjects,
      _interaction: row.interaction,
      specialisation: row.specialisation,
      account: row.account,
    })
  }
}

import type { PostgreSqlDriver } from '@mikro-orm/postgresql'

import { LockMode }              from '@mikro-orm/core'
import { MikroORM }              from '@mikro-orm/core'
import { Inject }                from '@nestjs/common'
import { Injectable }            from '@nestjs/common'

import { Customer as Aggregate } from '@collaboration/domain'

import { Customer }              from '../entities/index.js'
import { DomainEventPublisher }  from '../events/index.js'

@Injectable()
export class CustomerEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM<PostgreSqlDriver>,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    let row = await em.findOne(Customer, { id })
    if (!row) {
      await em.execute('insert into customer (id) values (?) on conflict (id) do nothing', [id])
      row = await em.findOneOrFail(Customer, { id })
    }
    return this.toAggregate(row)
  }

  async getForUpdate(id: string): Promise<Aggregate> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    const row = await em.findOneOrFail(Customer, { id }, { lockMode: LockMode.PESSIMISTIC_WRITE })
    return this.toAggregate(row)
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork({ keepTransactionContext: true })
    if (root.isDeleted()) {
      await em.nativeDelete(Customer, { id: root.id })
    } else {
      const row = (await em.findOne(Customer, { id: root.id })) ?? new Customer()
      Object.assign(row, {
        id: root.id,
        version: root.version,
        openProjects: root.openProjects,
        completedProjects: root.completedProjects,
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }

  private toAggregate(row: Customer): Aggregate {
    return Object.assign(new Aggregate(row.id), {
      version: row.version,
      openProjects: row.openProjects,
      completedProjects: row.completedProjects,
    })
  }
}

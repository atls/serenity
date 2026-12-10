import { MikroORM }                         from '@mikro-orm/core'
import { Inject }                           from '@nestjs/common'
import { Injectable }                       from '@nestjs/common'

import { CategoryGroup as Aggregate }       from '@catalog/domain'

import { CategoryGroup }                    from '../entities/index.js'
import { DomainEventPublisher }             from '../events/index.js'
import { CategoryGroupEntityNotFoundError } from './errors/category-group-entity-not-found.error.js'

@Injectable()
export class CategoryGroupEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const row = await this.orm.em.fork().findOne(CategoryGroup, { id })
    if (!row) throw new CategoryGroupEntityNotFoundError(id)
    return Object.assign(new Aggregate(id), { name: row.name, version: row.version })
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork()
    if (root.isDeleted()) {
      await em.nativeDelete(CategoryGroup, { id: root.id })
    } else {
      const row = (await em.findOne(CategoryGroup, { id: root.id })) ?? new CategoryGroup()
      Object.assign(row, { id: root.id, name: root.name, version: root.version })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }
}

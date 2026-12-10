import { MikroORM }                    from '@mikro-orm/core'
import { Inject }                      from '@nestjs/common'
import { Injectable }                  from '@nestjs/common'

import { Category as Aggregate }       from '@catalog/domain'

import { Category }                    from '../entities/index.js'
import { CategoryGroup }               from '../entities/index.js'
import { DomainEventPublisher }        from '../events/index.js'
import { CategoryEntityNotFoundError } from './errors/category-entity-not-found.error.js'

@Injectable()
export class CategoryEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const row = await this.orm.em.fork().findOne(Category, { id })
    if (!row) throw new CategoryEntityNotFoundError(id)
    return Object.assign(new Aggregate(id), {
      name: row.name,
      version: row.version,
      groupId: row.group?.id ?? null,
    })
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork()
    if (root.isDeleted()) {
      await em.nativeDelete(Category, { id: root.id })
    } else {
      const row = (await em.findOne(Category, { id: root.id })) ?? new Category()
      Object.assign(row, {
        id: root.id,
        name: root.name,
        version: root.version,
        group: root.groupId ? em.getReference(CategoryGroup, root.groupId) : null,
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }
}

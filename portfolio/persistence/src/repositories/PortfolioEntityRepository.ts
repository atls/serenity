import { MikroORM }                     from '@mikro-orm/core'
import { Inject }                       from '@nestjs/common'
import { Injectable }                   from '@nestjs/common'

import { Portfolio as Aggregate }       from '@portfolio/domain'

import { Portfolio }                    from '../entities/index.js'
import { DomainEventPublisher }         from '../events/index.js'
import { PortfolioEntityNotFoundError } from './errors/portfolio-entity-not-found.error.js'

@Injectable()
export class PortfolioEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const row = await this.orm.em.fork().findOne(Portfolio, { id })
    if (!row) throw new PortfolioEntityNotFoundError(id)
    return Object.assign(new Aggregate(id), {
      name: row.name,
      version: row.version,
      userId: row.userId,
      images: row.images,
    })
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork()
    if (root.isDeleted()) {
      await em.nativeDelete(Portfolio, { id: root.id })
    } else {
      const row = (await em.findOne(Portfolio, { id: root.id })) ?? new Portfolio()
      Object.assign(row, {
        id: root.id,
        name: root.name,
        version: root.version,
        userId: root.userId,
        images: root.images,
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }
}

import { MikroORM }               from '@mikro-orm/core'
import { Inject }                 from '@nestjs/common'
import { Injectable }             from '@nestjs/common'

import { Portfolio as Entry }     from '@portfolio/domain'

import { Portfolio }              from '../entities/index.js'
import { PortfolioNotFoundError } from './errors/portfolio-not-found.js'

@Injectable()
export class PortfolioRepository {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async find(filters?: { id?: Array<string>; userId?: Array<string> }) {
    return this.orm.em.fork().find(Portfolio, {
      ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
      ...(filters?.userId?.length ? { userId: { $in: filters.userId } } : {}),
    })
  }

  async getById(id: string): Promise<Entry> {
    const row = await this.orm.em.fork().findOne(Portfolio, { id })
    if (!row) throw new PortfolioNotFoundError(id)
    return Entry.restore({
      id,
      name: row.name,
      version: row.version,
      userId: row.userId,
      images: row.images ?? [],
    })
  }

  async insert(entry: Entry): Promise<void> {
    await this.orm.em.fork().insert(Object.assign(new Portfolio(), entry))
  }

  async update({ id, userId, name, images, version }: Entry): Promise<void> {
    const changed = await this.orm.em
      .fork()
      .nativeUpdate(Portfolio, { id, userId }, { name, images, version, updatedAt: new Date() })
    if (!changed) throw new PortfolioNotFoundError(id)
  }
}

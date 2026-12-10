import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'

import { Portfolio }  from '@portfolio/persistence'

@Injectable()
export class PortfolioQueriesService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async findAll(filters?: { id?: Array<string>; userId?: Array<string> }) {
    const rows = await this.orm.em.fork().find(Portfolio, {
      ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
      ...(filters?.userId?.length ? { userId: { $in: filters.userId } } : {}),
    })
    return { rows, pageInfo: { hasNext: false } }
  }
}

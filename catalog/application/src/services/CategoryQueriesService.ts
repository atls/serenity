import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'

import { Category }   from '@catalog/persistence'

@Injectable()
export class CategoryQueriesService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async findAll(filters?: { id?: Array<string> }) {
    const ids = filters?.id
    const rows = await this.orm.em.fork().find(Category, ids?.length ? { id: { $in: ids } } : {})
    return { rows, pageInfo: { hasNext: false } }
  }
}

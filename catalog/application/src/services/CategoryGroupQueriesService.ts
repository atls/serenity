import type { PostgreSqlDriver } from '@mikro-orm/postgresql'

import { MikroORM }              from '@mikro-orm/core'
import { Inject }                from '@nestjs/common'
import { Injectable }            from '@nestjs/common'

import { CategoryGroup }         from '@catalog/persistence'

@Injectable()
export class CategoryGroupQueriesService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM<PostgreSqlDriver>) {}

  async findAll(filters?: { search?: string }) {
    const query = this.orm.em
      .fork()
      .createQueryBuilder(CategoryGroup, 'g')
      .leftJoinAndSelect('g.children', 'child')
    if (filters?.search) {
      const term = `%${filters.search}%`
      query.where('g.name ilike ? or child.name ilike ?', [term, term])
    }
    const groups = await query.getResultList()
    const rows = groups.map(({ id, name, children }) => ({
      id,
      name,
      children: children.getItems(),
    }))
    return { rows, pageInfo: { hasNext: false } }
  }
}

import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'

import { Project }    from '@collaboration/persistence'

@Injectable()
export class ProjectQueriesService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}
  async findAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: string[]; customerId?: string[] }
  ) {
    const records = await this.orm.em
      .fork()
      .find(
        Project,
        {
          ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
          ...(filters?.customerId?.length ? { customerId: { $in: filters.customerId } } : {}),
        },
        { ...(pager ? { offset: pager.offset || 0, limit: (pager.take || 25) + 1 } : {}) }
      )
    const rows = records.map((row) => ({
      ...row,
      publicationDate: row.publicationDate?.getTime() ?? null,
    }))
    return { rows, pageInfo: { hasNext: pager ? rows.length > (pager.take || 25) : false } }
  }
}

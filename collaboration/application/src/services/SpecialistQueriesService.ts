import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'

import { Specialist } from '@collaboration/persistence'

@Injectable()
export class SpecialistQueriesService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async findAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: Array<string> }
  ) {
    const take = pager?.take || 25
    const records = await this.orm.em
      .fork()
      .find(
        Specialist,
        { ...(filters?.id?.length ? { id: { $in: filters.id } } : {}) },
        { ...(pager ? { offset: pager.offset ?? 0, limit: take + 1, orderBy: { id: 'asc' } } : {}) }
      )
    const rows = pager ? records.slice(0, take) : records
    return { rows, pageInfo: { hasNext: records.length > rows.length } }
  }
}

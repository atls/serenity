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
    const records = await this.orm.em
      .fork()
      .find(
        Specialist,
        { ...(filters?.id?.length ? { id: { $in: filters.id } } : {}) },
        { ...(pager ? { offset: pager.offset || 0, limit: (pager.take || 25) + 1 } : {}) }
      )
    const rows = records
    return { rows, pageInfo: { hasNext: pager ? rows.length > (pager.take || 25) : false } }
  }
}

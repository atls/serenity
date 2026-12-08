import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'

import { Review }     from '@collaboration/persistence'

@Injectable()
export class ReviewQueriesService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}
  async findAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: string[]; projectId?: string[]; specialistId?: string[] }
  ) {
    const records = await this.orm.em
      .fork()
      .find(
        Review,
        {
          ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
          ...(filters?.projectId?.length ? { projectId: { $in: filters.projectId } } : {}),
          ...(filters?.specialistId?.length ? { specialistId: { $in: filters.specialistId } } : {}),
        },
        { ...(pager ? { offset: pager.offset || 0, limit: (pager.take || 25) + 1 } : {}) }
      )
    const rows = records
    return { rows, pageInfo: { hasNext: pager ? rows.length > (pager.take || 25) : false } }
  }
}

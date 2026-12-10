import { MikroORM }         from '@mikro-orm/core'
import { Inject }           from '@nestjs/common'
import { Injectable }       from '@nestjs/common'

import { Reply }            from '@collaboration/persistence'

import { discussionResult } from './discussion-result.js'

@Injectable()
export class ReplyQueriesService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}
  async findAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: string[]; projectId?: string[]; specialistId?: string[] }
  ) {
    const records = await this.orm.em
      .fork()
      .find(
        Reply,
        {
          ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
          ...(filters?.projectId?.length ? { projectId: { $in: filters.projectId } } : {}),
          ...(filters?.specialistId?.length ? { specialistId: { $in: filters.specialistId } } : {}),
        },
        {
          ...(pager ? { offset: pager.offset || 0, limit: (pager.take || 25) + 1 } : {}),
          populate: ['discussion.messages'],
        }
      )
    const rows = records.map((row) => ({
      ...row,
      discussionId: row.discussionId,
      discussion: discussionResult(row.discussion),
    }))
    return { rows, pageInfo: { hasNext: pager ? rows.length > (pager.take || 25) : false } }
  }
  async findOne(id: string) {
    const result = await this.findAll({ take: 1, offset: 0 }, { id: [id] })
    return result.rows[0]
  }
}

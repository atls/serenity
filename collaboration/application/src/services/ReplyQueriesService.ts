import { MikroORM }         from '@mikro-orm/core'
import { Inject }           from '@nestjs/common'
import { Injectable }       from '@nestjs/common'

import { Project }          from '@collaboration/persistence'
import { Reply }            from '@collaboration/persistence'

import { OrderAccess }      from '../permissions/order-access.js'
import { discussionResult } from './discussion-result.js'
import { visiblePage }      from './visible-page.js'

@Injectable()
export class ReplyQueriesService {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(OrderAccess) private readonly access: OrderAccess
  ) {}

  async findAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: Array<string>; projectId?: Array<string>; specialistId?: Array<string> },
    user?: string
  ) {
    if (!user) return { rows: [], pageInfo: { hasNext: false } }
    const em = this.orm.em.fork()
    const owned = await em.find(
      Project,
      {
        customerId: user,
        ...(filters?.projectId?.length ? { id: { $in: filters.projectId } } : {}),
      },
      { fields: ['id', 'customerId'] }
    )
    return visiblePage(pager, async (batch) => {
      const records = await em.find(
        Reply,
        {
          $or: [{ specialistId: user }, { projectId: { $in: owned.map((project) => project.id) } }],
          ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
          ...(filters?.projectId?.length ? { projectId: { $in: filters.projectId } } : {}),
          ...(filters?.specialistId?.length ? { specialistId: { $in: filters.specialistId } } : {}),
        },
        {
          ...batch,
          orderBy:
            filters?.specialistId?.length === 1 && filters.specialistId[0] === user
              ? { createdAt: 'desc', id: 'asc' }
              : { id: 'asc' },
          populateOrderBy: { discussion: { messages: { createdAt: 'asc', id: 'asc' } } },
          populate: ['discussion.messages'],
        }
      )
      const projectIds = [...new Set(records.map((row) => row.projectId))]
      const projects = await em.find(
        Project,
        { id: { $in: projectIds } },
        { fields: ['id', 'customerId'] }
      )
      const byId = new Map(projects.map((row) => [row.id, row]))
      const allowed = await Promise.all(
        records.map(async (row) => {
          const project = byId.get(row.projectId)
          const thread = row.discussion
          return (
            !!project &&
            (project.customerId === user || row.specialistId === user) &&
            project.customerId === thread.customerId &&
            row.specialistId === thread.specialistId &&
            (await this.access.participants(thread)) &&
            (await this.access.reply(row.id, user)) &&
            this.access.discussion(thread, user, 'read')
          )
        })
      )
      const rows = records
        .filter((_, index) => allowed[index])
        .map((row) => ({
          ...row,
          discussionId: row.discussionId,
          discussion: discussionResult(row.discussion),
        }))
      return { visible: rows, scanned: records.length }
    })
  }
}

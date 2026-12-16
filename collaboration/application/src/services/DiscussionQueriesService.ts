import { MikroORM }         from '@mikro-orm/core'
import { Inject }           from '@nestjs/common'
import { Injectable }       from '@nestjs/common'

import { Discussion }       from '@collaboration/persistence'
import { Chat }             from '@collaboration/persistence'

import { OrderAccess }      from '../permissions/order-access.js'
import { discussionResult } from './discussion-result.js'
import { visiblePage }      from './visible-page.js'

@Injectable()
export class DiscussionQueriesService {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(OrderAccess) private readonly access: OrderAccess
  ) {}

  async findAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: Array<string>; customerId?: Array<string>; specialistId?: Array<string> },
    user?: string
  ) {
    if (!user) return { rows: [], pageInfo: { hasNext: false } }
    return visiblePage(pager, async (batch) => {
      const records = await this.orm.em.fork().find(
        Discussion,
        {
          $or: [{ customerId: user }, { specialistId: user }],
          ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
          ...(filters?.customerId?.length ? { customerId: { $in: filters.customerId } } : {}),
          ...(filters?.specialistId?.length ? { specialistId: { $in: filters.specialistId } } : {}),
        },
        {
          ...batch,
          orderBy: { id: 'asc' },
          populate: ['messages'],
        }
      )
      const rows = await this.visible(records, user)
      return { visible: rows, scanned: records.length }
    })
  }

  async findChatAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: Array<string>; customerId?: Array<string>; specialistId?: Array<string> },
    user?: string
  ) {
    if (!user) return { rows: [], pageInfo: { hasNext: false } }
    const em = this.orm.em.fork()
    return visiblePage(pager, async (batch) => {
      const chats = await em.find(
        Chat,
        {
          $or: [{ customerId: user }, { specialistId: user }],
          ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
          ...(filters?.customerId?.length ? { customerId: { $in: filters.customerId } } : {}),
          ...(filters?.specialistId?.length ? { specialistId: { $in: filters.specialistId } } : {}),
        },
        { ...batch, orderBy: { id: 'asc' } }
      )
      const threads = chats.length
        ? await em.find(
            Discussion,
            { id: { $in: chats.map((chat) => chat.discussionId) } },
            { populate: ['messages'] }
          )
        : []
      const rows = await this.visible(
        chats.flatMap((chat) =>
          threads.filter(
            (thread) =>
              chat.discussionId === thread.id &&
              chat.customerId === thread.customerId &&
              chat.specialistId === thread.specialistId
          )),
        user
      )
      return { visible: rows, scanned: chats.length }
    })
  }

  private async visible(threads: Array<Discussion>, user: string) {
    const allowed = await Promise.all(
      threads.map(
        async (thread) =>
          (await this.access.participants(thread)) && this.access.discussion(thread, user, 'read')
      )
    )
    return threads.filter((_, index) => allowed[index]).map(discussionResult)
  }
}

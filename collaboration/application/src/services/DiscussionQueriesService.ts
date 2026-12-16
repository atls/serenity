import { MikroORM }         from '@mikro-orm/core'
import { Inject }           from '@nestjs/common'
import { Injectable }       from '@nestjs/common'

import { Discussion }       from '@collaboration/persistence'
import { Chat }             from '@collaboration/persistence'

import { OrderAccess }      from '../permissions/order-access.js'
import { discussionResult } from './discussion-result.js'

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
    const records = await this.orm.em.fork().find(
      Discussion,
      {
        $or: [{ customerId: user }, { specialistId: user }],
        ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
        ...(filters?.customerId?.length ? { customerId: { $in: filters.customerId } } : {}),
        ...(filters?.specialistId?.length ? { specialistId: { $in: filters.specialistId } } : {}),
      },
      {
        ...(pager ? { offset: pager.offset || 0, limit: (pager.take || 25) + 1 } : {}),
        populate: ['messages'],
      }
    )
    const rows = await this.visible(records, user)
    return { rows, pageInfo: { hasNext: pager ? rows.length > (pager.take || 25) : false } }
  }

  async findChatAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: Array<string>; customerId?: Array<string>; specialistId?: Array<string> },
    user?: string
  ) {
    if (!user) return { rows: [], pageInfo: { hasNext: false } }
    const em = this.orm.em.fork()
    const chats = await em.find(
      Chat,
      {
        $or: [{ customerId: user }, { specialistId: user }],
        ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
        ...(filters?.customerId?.length ? { customerId: { $in: filters.customerId } } : {}),
        ...(filters?.specialistId?.length ? { specialistId: { $in: filters.specialistId } } : {}),
      },
      { ...(pager ? { offset: pager.offset || 0, limit: (pager.take || 25) + 1 } : {}) }
    )
    const threads = chats.length
      ? await em.find(
          Discussion,
          { id: { $in: chats.map((chat) => chat.discussionId) } },
          { populate: ['messages'] }
        )
      : []
    const rows = await this.visible(
      threads.filter((thread) =>
        chats.some(
          (chat) =>
            chat.discussionId === thread.id &&
            chat.customerId === thread.customerId &&
            chat.specialistId === thread.specialistId
        )),
      user
    )
    return { rows, pageInfo: { hasNext: pager ? rows.length > (pager.take || 25) : false } }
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

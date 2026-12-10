import { MikroORM }         from '@mikro-orm/core'
import { Inject }           from '@nestjs/common'
import { Injectable }       from '@nestjs/common'

import { Discussion }       from '@collaboration/persistence'
import { Chat }             from '@collaboration/persistence'

import { discussionResult } from './discussion-result.js'

@Injectable()
export class DiscussionQueriesService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}
  async findAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: string[]; customerId?: string[]; specialistId?: string[] }
  ) {
    const records = await this.orm.em
      .fork()
      .find(
        Discussion,
        {
          ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
          ...(filters?.customerId?.length ? { customerId: { $in: filters.customerId } } : {}),
          ...(filters?.specialistId?.length ? { specialistId: { $in: filters.specialistId } } : {}),
        },
        {
          ...(pager ? { offset: pager.offset || 0, limit: (pager.take || 25) + 1 } : {}),
          populate: ['messages'],
        }
      )
    const rows = records.map(discussionResult)
    return { rows, pageInfo: { hasNext: pager ? rows.length > (pager.take || 25) : false } }
  }
  async findChatAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: string[]; customerId?: string[]; specialistId?: string[] }
  ) {
    const em = this.orm.em.fork()
    const chats = await em.find(
      Chat,
      {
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
    const rows = threads.map(discussionResult)
    return { rows, pageInfo: { hasNext: pager ? rows.length > (pager.take || 25) : false } }
  }
}

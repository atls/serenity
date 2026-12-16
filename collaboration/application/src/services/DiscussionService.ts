import { Inject }                      from '@nestjs/common'
import { Injectable }                  from '@nestjs/common'

import { Chat }                        from '@collaboration/domain'
import { Discussion }                  from '@collaboration/domain'
import { ChatEntityRepository }        from '@collaboration/persistence'
import { DiscussionEntityRepository }  from '@collaboration/persistence'
import { MessageEntityRepository }     from '@collaboration/persistence'

import { AddDiscussionMessageCommand } from '../commands/index.js'
import { OrderAccess }                 from '../permissions/order-access.js'
import { requireAccess }               from '../permissions/order-access.js'

@Injectable()
export class DiscussionService {
  constructor(
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(MessageEntityRepository) private readonly messageRepository: MessageEntityRepository,
    @Inject(DiscussionEntityRepository)
    private readonly discussionRepository: DiscussionEntityRepository,
    @Inject(ChatEntityRepository) private readonly chatRepository: ChatEntityRepository
  ) {}

  async addMessage(command: AddDiscussionMessageCommand) {
    requireAccess(
      command.authorId === command.customerId || command.authorId === command.specialistId
    )
    requireAccess(
      (await this.access.role(command.customerId, 'customer')) &&
        (await this.access.role(command.specialistId, 'specialist'))
    )
    let chat = await this.chatRepository.getByParticipants(command.customerId, command.specialistId)

    const existing = Boolean(chat)
    if (!chat) {
      const discussion = Discussion.create(command.specialistId, command.customerId)
      chat = Chat.create(command.customerId, command.specialistId, discussion.id)

      await this.discussionRepository.save(discussion)
      await this.chatRepository.save(chat)
    }

    const discussion = await this.discussionRepository.getById(chat.discussionId)

    requireAccess(
      discussion.customerId === command.customerId &&
        discussion.specialistId === command.specialistId
    )
    if (existing) requireAccess(await this.access.discussion(discussion, command.authorId, 'send'))
    const message = discussion.message(command.authorId, command.message)

    await this.messageRepository.save(message)

    return message
  }
}

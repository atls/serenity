import { Inject }                      from '@nestjs/common'
import { Injectable }                  from '@nestjs/common'

import { Chat }                        from '@collaboration/domain'
import { Discussion }                  from '@collaboration/domain'
import { ChatRepository }              from '@collaboration/persistence'
import { DiscussionRepository }        from '@collaboration/persistence'
import { MessageRepository }           from '@collaboration/persistence'

import { OrderAccess }                 from '../permissions/order-access.js'
import { PermissionSynchronizer }      from '../permissions/synchronize.js'
import { AddDiscussionMessageCommand } from './commands/add-message.js'
import { requireAccess }               from '../permissions/order-access.js'

@Injectable()
export class DirectMessages {
  constructor(
    @Inject(PermissionSynchronizer) private readonly permissions: PermissionSynchronizer,
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(MessageRepository) private readonly messageRepository: MessageRepository,
    @Inject(DiscussionRepository)
    private readonly discussionRepository: DiscussionRepository,
    @Inject(ChatRepository) private readonly chatRepository: ChatRepository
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

    if (!chat) {
      const discussion = Discussion.create(command.specialistId, command.customerId)
      chat = Chat.create(command.customerId, command.specialistId, discussion.id)

      await this.discussionRepository.save(discussion)
      await this.chatRepository.save(chat)
      requireAccess(await this.permissions.chatCreated(chat.id))
    }

    const discussion = await this.discussionRepository.getById(chat.discussionId)

    requireAccess(
      discussion.customerId === command.customerId &&
        discussion.specialistId === command.specialistId
    )
    requireAccess(await this.access.discussion(discussion, command.authorId, 'send'))
    const message = discussion.message(command.authorId, command.message)

    await this.messageRepository.save(message)

    return message
  }
}

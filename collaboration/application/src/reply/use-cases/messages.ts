import { Inject }                 from '@nestjs/common'
import { Injectable }             from '@nestjs/common'

import { ProjectRepository }      from '@collaboration/persistence'
import { ReplyRepository }        from '@collaboration/persistence'
import { DiscussionRepository }   from '@collaboration/persistence'
import { MessageRepository }      from '@collaboration/persistence'

import { OrderAccess }            from '../../permissions/order-access.js'
import { AddReplyMessageCommand } from '../commands/add-message.js'
import { requireAccess }          from '../../permissions/order-access.js'

@Injectable()
export class ReplyMessages {
  constructor(
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(ProjectRepository) private readonly projectRepository: ProjectRepository,
    @Inject(ReplyRepository) private readonly replyRepository: ReplyRepository,
    @Inject(DiscussionRepository) private readonly discussionRepository: DiscussionRepository,
    @Inject(MessageRepository) private readonly messageRepository: MessageRepository
  ) {}

  async addMessage(command: AddReplyMessageCommand) {
    const reply = await this.replyRepository.getById(command.replyId)
    const discussion = await this.discussionRepository.getById(reply.discussionId)

    const project = await this.projectRepository.getById(reply.projectId)
    requireAccess(
      project.customerId === discussion.customerId && reply.specialistId === discussion.specialistId
    )
    requireAccess(
      (await this.access.participants(discussion)) &&
        (await this.access.reply(reply.id, command.authorId)) &&
        (await this.access.discussion(discussion, command.authorId, 'send'))
    )
    const message = discussion.message(command.authorId, command.message)

    await this.messageRepository.save(message)

    return message
  }
}

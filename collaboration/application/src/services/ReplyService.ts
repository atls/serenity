import { Inject }                     from '@nestjs/common'
import { Injectable }                 from '@nestjs/common'

import { ProjectStatus }              from '@collaboration/domain'
import { ReplyStatus }                from '@collaboration/domain'
import { DiscussionEntityRepository } from '@collaboration/persistence'
import { MessageEntityRepository }    from '@collaboration/persistence'
import { ProjectEntityRepository }    from '@collaboration/persistence'
import { ReplyEntityRepository }      from '@collaboration/persistence'

import { AddReplyMessageCommand }     from '../commands/index.js'
import { ChangeReplyStatusCommand }   from '../commands/index.js'
import { OrderAccess }                from '../permissions/order-access.js'
import { requireAccess }              from '../permissions/order-access.js'

@Injectable()
export class ReplyService {
  constructor(
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(ProjectEntityRepository) private readonly projectRepository: ProjectEntityRepository,
    @Inject(MessageEntityRepository) private readonly messageRepository: MessageEntityRepository,
    @Inject(DiscussionEntityRepository)
    private readonly discussionRepository: DiscussionEntityRepository,
    @Inject(ReplyEntityRepository) private readonly replyRepository: ReplyEntityRepository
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

  async changeStatus(command: ChangeReplyStatusCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    const { projectId } = await this.replyRepository.getById(command.replyId)
    return this.projectRepository.change(projectId, async (project) => {
      requireAccess(
        project.status === ProjectStatus.published &&
          (await this.access.project(command.customerId, project, 'choose'))
      )
      const reply = await this.replyRepository.getById(command.replyId)
      requireAccess(
        reply.projectId === project.id && (await this.access.reply(reply.id, command.customerId))
      )
      requireAccess(
        reply.status === ReplyStatus.new ||
          reply.status === ReplyStatus.candidate ||
          reply.status === ReplyStatus.denied
      )
      requireAccess(
        command.status === ReplyStatus.candidate || command.status === ReplyStatus.denied
      )
      project.changeReplyStatus(reply, command.status)
      await this.replyRepository.save(reply)
      return reply
    })
  }
}

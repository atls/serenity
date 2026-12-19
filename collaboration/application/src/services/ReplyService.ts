import { Inject }                     from '@nestjs/common'
import { Injectable }                 from '@nestjs/common'

import { DiscussionEntityRepository } from '@collaboration/persistence'
import { MessageEntityRepository }    from '@collaboration/persistence'
import { ProjectEntityRepository }    from '@collaboration/persistence'
import { ReplyEntityRepository }      from '@collaboration/persistence'

import { AddReplyMessageCommand }     from '../commands/index.js'
import { ChangeReplyStatusCommand }   from '../commands/index.js'

@Injectable()
export class ReplyService {
  constructor(
    @Inject(ProjectEntityRepository) private readonly projectRepository: ProjectEntityRepository,
    @Inject(MessageEntityRepository) private readonly messageRepository: MessageEntityRepository,
    @Inject(DiscussionEntityRepository)
    private readonly discussionRepository: DiscussionEntityRepository,
    @Inject(ReplyEntityRepository) private readonly replyRepository: ReplyEntityRepository
  ) {}

  async addMessage(command: AddReplyMessageCommand) {
    const reply = await this.replyRepository.getById(command.replyId)
    const discussion = await this.discussionRepository.getById(reply.discussionId)
    if (!discussion.hasParticipant(command.authorId)) return null

    const message = discussion.message(command.authorId, command.message)

    await this.messageRepository.save(message)

    return message
  }

  async changeStatus(command: ChangeReplyStatusCommand) {
    const reply = await this.replyRepository.getById(command.replyId)
    const project = await this.projectRepository.getById(reply.projectId)

    if (!project.changeReplyStatus(reply, command.status, command.customerId)) return null

    await this.replyRepository.save(reply)

    return reply
  }
}

import { Inject }                     from '@nestjs/common'
import { Injectable }                 from '@nestjs/common'

import { Address }                    from '@collaboration/domain'
import { Discussion }                 from '@collaboration/domain'
import { Reply }                      from '@collaboration/domain'
import { CustomerEntityRepository }   from '@collaboration/persistence'
import { DiscussionEntityRepository } from '@collaboration/persistence'
import { MessageEntityRepository }    from '@collaboration/persistence'
import { ProjectEntityRepository }    from '@collaboration/persistence'
import { ReplyEntityRepository }      from '@collaboration/persistence'
import { SpecialistEntityRepository } from '@collaboration/persistence'

import { AddProjectReplyCommand }     from '../commands/index.js'
import { ChooseSpecialistCommand }    from '../commands/index.js'
import { ConfirmProjectReplyCommand } from '../commands/index.js'
import { RejectProjectReplyCommand }  from '../commands/index.js'
import { UpdateProjectCommand }       from '../commands/index.js'

@Injectable()
export class ProjectService {
  constructor(
    @Inject(ProjectEntityRepository) private readonly projectRepository: ProjectEntityRepository,
    @Inject(SpecialistEntityRepository)
    private readonly specialistRepository: SpecialistEntityRepository,
    @Inject(CustomerEntityRepository) private readonly customerRepository: CustomerEntityRepository,
    @Inject(MessageEntityRepository) private readonly messageRepository: MessageEntityRepository,
    @Inject(DiscussionEntityRepository)
    private readonly discussionRepository: DiscussionEntityRepository,
    @Inject(ReplyEntityRepository) private readonly replyRepository: ReplyEntityRepository
  ) {}

  async update(command: UpdateProjectCommand) {
    const project = await this.projectRepository.getById(command.id)
    if (!project.isOwner(command.customerId)) return null

    project.update(
      command.name,
      command.photos,
      new Address(command.address),
      command.beginningOfWork,
      command.budget,
      command.legalEntitiesOnly,
      command.worksheet,
      command.description
    )

    await this.projectRepository.save(project)

    return project
  }

  async addReply(command: AddProjectReplyCommand) {
    const project = await this.projectRepository.getById(command.projectId)
    if (!project.acceptsReply(command.specialistId)) return null
    const specialist = await this.specialistRepository.getById(command.specialistId)
    const customer = await this.customerRepository.getById(project.customerId)

    const discussion = Discussion.create(specialist.id, customer.id)
    const message = discussion.message(specialist.id, command.message)

    const reply = Reply.create(project.id, specialist.id, discussion.id)

    await this.discussionRepository.save(discussion)
    await this.messageRepository.save(message)
    await this.replyRepository.save(reply)

    return reply
  }

  async rejectReply(command: RejectProjectReplyCommand) {
    const project = await this.projectRepository.getById(command.projectId)
    if (!project.selectedReplyId) return null
    const reply = await this.replyRepository.getById(project.selectedReplyId)

    if (!project.rejectReply(reply, command.specialistId)) return null

    await this.projectRepository.save(project)
    await this.replyRepository.save(reply)

    return reply
  }

  async confirmReply(command: ConfirmProjectReplyCommand) {
    const project = await this.projectRepository.getById(command.projectId)
    if (!project.selectedReplyId) return null
    const reply = await this.replyRepository.getById(project.selectedReplyId)

    if (!project.confirmReply(reply, command.specialistId)) return null

    await this.projectRepository.save(project)
    await this.replyRepository.save(reply)

    return reply
  }

  async chooseSpecialist(command: ChooseSpecialistCommand) {
    const reply = await this.replyRepository.getById(command.replyId)
    const project = await this.projectRepository.getById(reply.projectId)

    if (!project.chooseSpecialist(reply, command.customerId)) return null

    await this.projectRepository.save(project)
    await this.replyRepository.save(reply)

    return project
  }
}

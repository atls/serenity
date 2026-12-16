import { Inject }                     from '@nestjs/common'
import { Injectable }                 from '@nestjs/common'
import { RpcException }               from '@nestjs/microservices'

import { ProjectStatus }              from '@collaboration/domain'
import { ReplyStatus }                from '@collaboration/domain'
import { Address }                    from '@collaboration/domain'
import { Discussion }                 from '@collaboration/domain'
import { Reply }                      from '@collaboration/domain'
import { CustomerEntityRepository }   from '@collaboration/persistence'
import { DiscussionEntityRepository } from '@collaboration/persistence'
import { MessageEntityRepository }    from '@collaboration/persistence'
import { ProjectEntityRepository }    from '@collaboration/persistence'
import { ReplyEntityRepository }      from '@collaboration/persistence'
import { SpecialistEntityRepository } from '@collaboration/persistence'
import { InvalidGrpcFieldsError }     from '@protos/common/grpc-validation'
import { ImageOwnership }             from '@protos/files/images'

import { AddProjectReplyCommand }     from '../commands/index.js'
import { ChooseSpecialistCommand }    from '../commands/index.js'
import { ConfirmProjectReplyCommand } from '../commands/index.js'
import { RejectProjectReplyCommand }  from '../commands/index.js'
import { UpdateProjectCommand }       from '../commands/index.js'
import { OrderAccess }                from '../permissions/order-access.js'
import { PermissionSynchronizer }     from '../permissions/permission-synchronizer.js'
import { CategoryLookup }             from './CategoryLookup.js'
import { ReplyUnavailableError }      from './errors/reply-unavailable.error.js'
import { ReplyQueriesService }        from './ReplyQueriesService.js'
import { requireAccess }              from '../permissions/order-access.js'
import { worksheet }                  from './worksheet.js'

@Injectable()
export class ProjectService {
  constructor(
    @Inject(PermissionSynchronizer) private readonly permissions: PermissionSynchronizer,
    @Inject(ReplyQueriesService) private readonly replies: ReplyQueriesService,
    @Inject(CategoryLookup) private readonly categories: CategoryLookup,
    @Inject(ImageOwnership) private readonly images: ImageOwnership,
    @Inject(OrderAccess) private readonly access: OrderAccess,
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
    requireAccess(await this.access.role(command.customerId, 'customer'))
    return this.projectRepository.change(command.id, async (project) => {
      requireAccess(
        (project.status === ProjectStatus.draft || project.status === ProjectStatus.published) &&
          (await this.access.project(command.customerId, project, 'edit'))
      )

      const answers = worksheet(command.worksheet)
      if (!(await this.categories.contains([project.categoryId])))
        throw new RpcException({ code: 3, message: 'Unknown project category' })
      if (command.photos.length)
        requireAccess(await this.images.owns(command.customerId, command.photos))
      project.update(
        command.name,
        command.photos,
        new Address(command.address),
        command.beginningOfWork,
        command.budget,
        command.legalEntitiesOnly,
        answers,
        command.description
      )

      return project
    })
  }

  async addReply(command: AddProjectReplyCommand) {
    requireAccess(await this.access.role(command.specialistId, 'specialist'))
    const text = command.message.trim()
    if (!text) throw new InvalidGrpcFieldsError({ message: 'Enter a reply' })
    const id = await this.projectRepository.change(command.projectId, async (project) => {
      requireAccess(
        project.status === ProjectStatus.published &&
          (await this.access.project(command.specialistId, project, 'reply'))
      )
      requireAccess(
        await this.access.participants({
          customerId: project.customerId,
          specialistId: command.specialistId,
        })
      )
      const existing = await this.replyRepository.findByProjectAndSpecialist(
        project.id,
        command.specialistId
      )
      if (existing) return existing.id
      const specialist = await this.specialistRepository.getById(command.specialistId)
      const customer = await this.customerRepository.getById(project.customerId)

      const discussion = Discussion.create(specialist.id, customer.id)
      const message = discussion.message(specialist.id, text)

      const reply = Reply.create(project.id, specialist.id, discussion.id)

      await this.discussionRepository.save(discussion)
      await this.messageRepository.save(message)
      await this.replyRepository.save(reply)
      project.incrementReplyCount()
      return reply.id
    })
    await this.permissions.replyCreated(id)
    const result = await this.replies.findAll(
      undefined,
      { id: [id], projectId: [command.projectId], specialistId: [command.specialistId] },
      command.specialistId
    )
    const reply = result.rows.at(0)
    if (!reply) throw new ReplyUnavailableError()
    const first = reply.discussion.messages.at(0)
    if (first?.authorId !== command.specialistId || first.content.trim() !== text)
      throw new InvalidGrpcFieldsError({ message: 'A different reply already exists' })
    return reply
  }

  async rejectReply(command: RejectProjectReplyCommand) {
    return this.respond(command, false)
  }

  async confirmReply(command: ConfirmProjectReplyCommand) {
    return this.respond(command, true)
  }

  async chooseSpecialist(command: ChooseSpecialistCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    const { projectId } = await this.replyRepository.getById(command.replyId)
    return this.projectRepository.change(projectId, async (project) => {
      requireAccess(
        project.status === ProjectStatus.published &&
          (await this.access.project(command.customerId, project, 'choose'))
      )
      const reply = await this.replyRepository.getById(command.replyId)
      requireAccess(
        reply.projectId === project.id &&
          (reply.status === ReplyStatus.new || reply.status === ReplyStatus.candidate)
      )
      requireAccess(
        (await this.access.role(reply.specialistId, 'specialist')) &&
          (await this.access.reply(reply.id, command.customerId))
      )
      project.chooseSpecialist(reply)
      await this.replyRepository.save(reply)
      return project
    })
  }

  private async respond(
    command: ConfirmProjectReplyCommand | RejectProjectReplyCommand,
    confirm: boolean
  ) {
    requireAccess(await this.access.role(command.specialistId, 'specialist'))
    return this.projectRepository.change(command.projectId, async (project) => {
      requireAccess(
        project.status === ProjectStatus.selected &&
          (await this.access.project(command.specialistId, project, 'respond'))
      )
      const reply = await this.replyRepository.getById(project.selectedReplyId)
      requireAccess(
        reply.projectId === project.id &&
          reply.specialistId === command.specialistId &&
          reply.status === ReplyStatus.chosen
      )
      requireAccess(await this.access.reply(reply.id, command.specialistId))
      if (confirm) project.confirmReply(reply)
      else project.rejectReply(reply)
      await this.replyRepository.save(reply)
      return reply
    })
  }
}

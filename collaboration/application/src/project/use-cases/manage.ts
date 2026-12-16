import { Inject }                     from '@nestjs/common'
import { Injectable }                 from '@nestjs/common'

import { ProjectStatus }              from '@collaboration/domain'
import { ReplyStatus }                from '@collaboration/domain'
import { Address }                    from '@collaboration/domain'
import { Discussion }                 from '@collaboration/domain'
import { Reply }                      from '@collaboration/domain'
import { CustomerRepository }         from '@collaboration/persistence'
import { DiscussionRepository }       from '@collaboration/persistence'
import { MessageRepository }          from '@collaboration/persistence'
import { ProjectRepository }          from '@collaboration/persistence'
import { ReplyRepository }            from '@collaboration/persistence'
import { SpecialistRepository }       from '@collaboration/persistence'

import { OrderAccess }                from '../../permissions/order-access.js'
import { PermissionSynchronizer }     from '../../permissions/synchronize.js'
import { AddProjectReplyCommand }     from '../commands/add-reply.js'
import { ChooseSpecialistCommand }    from '../commands/choose-specialist.js'
import { ConfirmProjectReplyCommand } from '../commands/confirm-reply.js'
import { RejectProjectReplyCommand }  from '../commands/reject-reply.js'
import { UpdateProjectCommand }       from '../commands/update.js'
import { requireAccess }              from '../../permissions/order-access.js'

@Injectable()
export class ManageProjects {
  constructor(
    @Inject(PermissionSynchronizer) private readonly permissions: PermissionSynchronizer,
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(ProjectRepository) private readonly projectRepository: ProjectRepository,
    @Inject(SpecialistRepository)
    private readonly specialistRepository: SpecialistRepository,
    @Inject(CustomerRepository) private readonly customerRepository: CustomerRepository,
    @Inject(MessageRepository) private readonly messageRepository: MessageRepository,
    @Inject(DiscussionRepository)
    private readonly discussionRepository: DiscussionRepository,
    @Inject(ReplyRepository) private readonly replyRepository: ReplyRepository
  ) {}

  async update(command: UpdateProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    return this.projectRepository.change(command.id, async (project) => {
      requireAccess(
        (project.status === ProjectStatus.draft || project.status === ProjectStatus.published) &&
          (await this.access.project(command.customerId, project, 'edit'))
      )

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

      return project
    })
  }

  async addReply(command: AddProjectReplyCommand) {
    requireAccess(await this.access.role(command.specialistId, 'specialist'))
    const result = await this.projectRepository.change(command.projectId, async (project) => {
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
      const specialist = await this.specialistRepository.getById(command.specialistId)
      const customer = await this.customerRepository.getById(project.customerId)

      const discussion = Discussion.create(specialist.id, customer.id)
      const message = discussion.message(specialist.id, command.message)

      const reply = Reply.create(project.id, specialist.id, discussion.id)

      await this.discussionRepository.save(discussion)
      await this.messageRepository.save(message)
      await this.replyRepository.save(reply)

      return {
        id: reply.id,
        status: reply.status,
        projectId: reply.projectId,
        discussion: {
          id: discussion.id,
          customerId: customer.id,
          specialistId: specialist.id,
          messages: [message],
        },
      }
    })
    requireAccess(await this.permissions.orderChanged(command.projectId, result.id))
    return result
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
    const result = await this.projectRepository.change(projectId, async (project) => {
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
    requireAccess(await this.permissions.orderChanged(projectId))
    return result
  }

  private async respond(
    command: ConfirmProjectReplyCommand | RejectProjectReplyCommand,
    confirm: boolean
  ) {
    requireAccess(await this.access.role(command.specialistId, 'specialist'))
    const result = await this.projectRepository.change(command.projectId, async (project) => {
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
    requireAccess(await this.permissions.orderChanged(command.projectId))
    return result
  }
}

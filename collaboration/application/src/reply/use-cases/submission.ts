import { Inject }                 from '@nestjs/common'
import { Injectable }             from '@nestjs/common'

import { Discussion }             from '@collaboration/domain'
import { Reply }                  from '@collaboration/domain'
import { ProjectStatus }          from '@collaboration/domain'
import { ProjectRepository }      from '@collaboration/persistence'
import { CustomerRepository }     from '@collaboration/persistence'
import { SpecialistRepository }   from '@collaboration/persistence'
import { MessageRepository }      from '@collaboration/persistence'
import { DiscussionRepository }   from '@collaboration/persistence'
import { ReplyRepository }        from '@collaboration/persistence'

import { OrderAccess }            from '../../permissions/order-access.js'
import { PermissionSynchronizer } from '../../permissions/synchronize.js'
import { SubmitReplyCommand }     from '../commands/submit.js'
import { requireAccess }          from '../../permissions/order-access.js'

@Injectable()
export class SubmitReply {
  constructor(
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(PermissionSynchronizer) private readonly permissions: PermissionSynchronizer,
    @Inject(ProjectRepository) private readonly projectRepository: ProjectRepository,
    @Inject(CustomerRepository) private readonly customerRepository: CustomerRepository,
    @Inject(SpecialistRepository) private readonly specialistRepository: SpecialistRepository,
    @Inject(MessageRepository) private readonly messageRepository: MessageRepository,
    @Inject(DiscussionRepository) private readonly discussionRepository: DiscussionRepository,
    @Inject(ReplyRepository) private readonly replyRepository: ReplyRepository
  ) {}

  async submit(command: SubmitReplyCommand) {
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
}

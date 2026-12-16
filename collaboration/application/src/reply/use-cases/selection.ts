import { Inject }                   from '@nestjs/common'
import { Injectable }               from '@nestjs/common'

import { ProjectStatus }            from '@collaboration/domain'
import { ReplyStatus }              from '@collaboration/domain'
import { ProjectRepository }        from '@collaboration/persistence'
import { ReplyRepository }          from '@collaboration/persistence'

import { OrderAccess }              from '../../permissions/order-access.js'
import { PermissionSynchronizer }   from '../../permissions/synchronize.js'
import { ChangeReplyStatusCommand } from '../commands/change-status.js'
import { SelectionResponse }        from '../commands/respond.js'
import { requireAccess }            from '../../permissions/order-access.js'

@Injectable()
export class ReplySelection {
  constructor(
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(PermissionSynchronizer) private readonly permissions: PermissionSynchronizer,
    @Inject(ProjectRepository) private readonly projectRepository: ProjectRepository,
    @Inject(ReplyRepository) private readonly replyRepository: ReplyRepository
  ) {}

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

  async reject(command: SelectionResponse) {
    return this.respond(command, false)
  }

  async confirm(command: SelectionResponse) {
    return this.respond(command, true)
  }

  private async respond(command: SelectionResponse, confirm: boolean) {
    requireAccess(await this.access.role(command.specialistId, 'specialist'))
    const result = await this.projectRepository.change(command.projectId, async (project) => {
      requireAccess(
        project.status === ProjectStatus.selected &&
          (await this.access.project(command.specialistId, project, 'respond'))
      )
      const reply = await this.replyRepository.getById(project.selectedReplyId)
      requireAccess(await this.access.reply(reply.id, command.specialistId))
      requireAccess(
        confirm
          ? project.confirmReply(reply, command.specialistId)
          : project.rejectReply(reply, command.specialistId)
      )
      await this.replyRepository.save(reply)
      return reply
    })
    requireAccess(await this.permissions.orderChanged(command.projectId))
    return result
  }
}

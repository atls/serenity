import type { OrderAccess }             from '../../permissions/order-access.js'
import type { PermissionSynchronizer }  from '../../permissions/synchronize.js'
import type { Projects }                from '../../ports/projects.js'
import type { Replies }                 from '../../ports/replies.js'
import type { ChooseSpecialistCommand } from '../commands/choose-specialist.js'

import { ProjectStatus }                from '@collaboration/domain'
import { ReplyStatus }                  from '@collaboration/domain'

import { requireAccess }                from '../../permissions/order-access.js'

export class SelectSpecialist {
  constructor(
    private readonly access: OrderAccess,
    private readonly permissions: PermissionSynchronizer,
    private readonly projects: Projects,
    private readonly replies: Replies
  ) {}

  async choose(command: ChooseSpecialistCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    const { projectId } = await this.replies.getById(command.replyId)
    const result = await this.projects.change(projectId, async (project) => {
      requireAccess(
        project.status === ProjectStatus.published &&
          (await this.access.project(command.customerId, project, 'choose'))
      )
      const reply = await this.replies.getById(command.replyId)
      requireAccess(
        reply.projectId === project.id &&
          (reply.status === ReplyStatus.new || reply.status === ReplyStatus.candidate)
      )
      requireAccess(
        (await this.access.role(reply.specialistId, 'specialist')) &&
          (await this.access.reply(reply.id, command.customerId))
      )
      project.chooseSpecialist(reply)
      await this.replies.save(reply)
      return project
    })
    requireAccess(await this.permissions.orderChanged(projectId))
    return result
  }
}

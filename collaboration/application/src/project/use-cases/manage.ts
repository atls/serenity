import { Inject }                  from '@nestjs/common'
import { Injectable }              from '@nestjs/common'

import { ProjectStatus }           from '@collaboration/domain'
import { ReplyStatus }             from '@collaboration/domain'
import { Address }                 from '@collaboration/domain'
import { ProjectRepository }       from '@collaboration/persistence'
import { ReplyRepository }         from '@collaboration/persistence'

import { OrderAccess }             from '../../permissions/order-access.js'
import { Images }                  from '../../permissions/ports/images.js'
import { PermissionSynchronizer }  from '../../permissions/synchronize.js'
import { ChooseSpecialistCommand } from '../commands/choose-specialist.js'
import { UpdateProjectCommand }    from '../commands/update.js'
import { requireAccess }           from '../../permissions/order-access.js'

@Injectable()
export class ManageProjects {
  constructor(
    @Inject(PermissionSynchronizer) private readonly permissions: PermissionSynchronizer,
    @Inject(Images) private readonly images: Images,
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(ProjectRepository) private readonly projectRepository: ProjectRepository,
    @Inject(ReplyRepository) private readonly replyRepository: ReplyRepository
  ) {}

  async update(command: UpdateProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    return this.projectRepository.change(command.id, async (project) => {
      requireAccess(
        (project.status === ProjectStatus.draft || project.status === ProjectStatus.published) &&
          (await this.access.project(command.customerId, project, 'edit'))
      )

      if (command.photos.length)
        requireAccess(await this.images.owns(command.customerId, command.photos))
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
}

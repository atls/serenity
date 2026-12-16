import type { OrderAccess }          from '../../permissions/order-access.js'
import type { Projects }             from '../../ports/projects.js'
import type { UpdateProjectCommand } from '../commands/update.js'

import { ProjectStatus }             from '@collaboration/domain'
import { Address }                   from '@collaboration/domain'

import { requireAccess }             from '../../permissions/order-access.js'

export class EditProjects {
  constructor(
    private readonly access: OrderAccess,
    private readonly projects: Projects
  ) {}

  async update(command: UpdateProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    return this.projects.change(command.id, async (project) => {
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
}

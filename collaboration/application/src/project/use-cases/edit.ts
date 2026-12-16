import type { OrderAccess }            from '../../permissions/order-access.js'
import type { Images }                 from '../../permissions/ports/images.js'
import type { PermissionSynchronizer } from '../../permissions/synchronize.js'
import type { Categories }             from '../../ports/categories.js'
import type { Customers }              from '../../ports/customers.js'
import type { Projects }               from '../../ports/projects.js'
import type { ProjectDetails }         from '../commands/details.js'

import { Address }                     from '@collaboration/domain'
import { ProjectStatus }               from '@collaboration/domain'
import { worksheet }                   from '@collaboration/domain'

import { UnknownCategoryError }        from '../../errors/unknown-category.js'
import { requireAccess }               from '../../permissions/order-access.js'

export class EditProjects {
  constructor(
    private readonly access: OrderAccess,
    private readonly categories: Categories,
    private readonly images: Images,
    private readonly customers: Customers,
    private readonly projects: Projects,
    private readonly permissions: PermissionSynchronizer
  ) {}

  async create(input: ProjectDetails & { categoryId: string }) {
    requireAccess(await this.access.role(input.customerId, 'customer'))
    const answers = await this.validate(input, input.categoryId)
    const customer = await this.customers.getById(input.customerId)
    const project = customer.createProject(
      await this.projects.nextId(),
      input.name,
      input.categoryId,
      input.photos,
      new Address(input.address),
      input.beginningOfWork,
      input.budget,
      input.legalEntitiesOnly,
      answers,
      input.description
    )
    await this.projects.save(project)
    requireAccess(await this.permissions.orderChanged(project.id))
    return project
  }

  async update(input: ProjectDetails & { id: string }) {
    requireAccess(await this.access.role(input.customerId, 'customer'))
    return this.projects.change(input.id, async (project) => {
      requireAccess(
        (project.status === ProjectStatus.draft || project.status === ProjectStatus.published) &&
          (await this.access.project(input.customerId, project, 'edit'))
      )
      const answers = await this.validate(input, project.categoryId)
      project.update(
        input.name,
        input.photos,
        new Address(input.address),
        input.beginningOfWork,
        input.budget,
        input.legalEntitiesOnly,
        answers,
        input.description
      )
      return project
    })
  }

  private async validate(input: ProjectDetails, categoryId: string) {
    const answers = worksheet(input.worksheet)
    if (!(await this.categories.contains([categoryId]))) throw new UnknownCategoryError()
    if (input.photos.length) requireAccess(await this.images.owns(input.customerId, input.photos))
    return answers
  }
}

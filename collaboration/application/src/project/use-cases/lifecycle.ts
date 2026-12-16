import type { OrderAccess }            from '../../permissions/order-access.js'
import type { PermissionSynchronizer } from '../../permissions/synchronize.js'
import type { Customers }              from '../../ports/customers.js'
import type { Projects }               from '../../ports/projects.js'
import type { Replies }                from '../../ports/replies.js'
import type { Reviews }                from '../../ports/reviews.js'
import type { CompleteProjectCommand } from '../commands/complete.js'
import type { CreateProjectCommand }   from '../commands/create.js'
import type { PublishProjectCommand }  from '../commands/publish.js'

import { ProjectStatus }               from '@collaboration/domain'
import { ReplyStatus }                 from '@collaboration/domain'
import { Address }                     from '@collaboration/domain'

import { requireAccess }               from '../../permissions/order-access.js'

export class ProjectLifecycle {
  constructor(
    private readonly access: OrderAccess,
    private readonly permissions: PermissionSynchronizer,
    private readonly customers: Customers,
    private readonly projects: Projects,
    private readonly replies: Replies,
    private readonly reviews: Reviews
  ) {}

  async create(command: CreateProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    const customer = await this.customers.getById(command.customerId)
    const projectId = await this.projects.nextId()

    const project = customer.createProject(
      projectId,
      command.name,
      command.categoryId,
      command.photos,
      new Address(command.address),
      command.beginningOfWork,
      command.budget,
      command.legalEntitiesOnly,
      command.worksheet,
      command.description
    )

    await this.projects.save(project)
    requireAccess(await this.permissions.orderChanged(project.id))

    return project
  }

  async publish(command: PublishProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    const result = await this.projects.change(command.projectId, async (project) => {
      requireAccess(
        project.status === ProjectStatus.draft &&
          (await this.access.project(command.customerId, project, 'edit'))
      )
      const customer = await this.customers.getById(project.customerId)
      customer.publishProject(project)
      await this.customers.save(customer)
      return project
    })
    requireAccess(await this.permissions.orderChanged(command.projectId))
    return result
  }

  async complete(command: CompleteProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    return this.projects.change(command.projectId, async (project) => {
      requireAccess(
        project.status === ProjectStatus.performed &&
          (await this.access.project(command.customerId, project, 'edit'))
      )
      const reply = await this.replies.getById(project.selectedReplyId)
      requireAccess(
        reply.projectId === project.id &&
          reply.status === ReplyStatus.performed &&
          (await this.access.reply(reply.id, command.customerId))
      )
      const customer = await this.customers.getById(project.customerId)
      const review = customer.completeProject(project, reply, command.rating, command.comment)
      await this.customers.save(customer)
      await this.reviews.save(review)
      await this.replies.save(reply)
      return review
    })
  }
}

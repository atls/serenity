import { Inject }                 from '@nestjs/common'
import { Injectable }             from '@nestjs/common'

import { IncompleteProjectError } from '@collaboration/domain'
import { ProjectStatus }          from '@collaboration/domain'
import { ReplyStatus }            from '@collaboration/domain'
import { CustomerRepository }     from '@collaboration/persistence'
import { ProjectRepository }      from '@collaboration/persistence'
import { ReplyRepository }        from '@collaboration/persistence'
import { ReviewRepository }       from '@collaboration/persistence'
import { worksheet }              from '@collaboration/domain'

import { UnknownCategoryError }   from '../../errors/unknown-category.js'
import { OrderAccess }            from '../../permissions/order-access.js'
import { Images }                 from '../../permissions/ports/images.js'
import { PermissionSynchronizer } from '../../permissions/synchronize.js'
import { Categories }             from '../../ports/categories.js'
import { CompleteProjectCommand } from '../commands/complete.js'
import { PublishProjectCommand }  from '../commands/publish.js'
import { requireAccess }          from '../../permissions/order-access.js'

@Injectable()
export class CustomerOrders {
  constructor(
    @Inject(PermissionSynchronizer) private readonly permissions: PermissionSynchronizer,
    @Inject(Categories) private readonly categories: Categories,
    @Inject(Images) private readonly images: Images,
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(CustomerRepository) private readonly customerRepository: CustomerRepository,
    @Inject(ProjectRepository) private readonly projectRepository: ProjectRepository,
    @Inject(ReplyRepository) private readonly replyRepository: ReplyRepository,
    @Inject(ReviewRepository) private readonly reviewRepository: ReviewRepository
  ) {}

  async publishProject(command: PublishProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    const result = await this.projectRepository.change(command.projectId, async (project) => {
      requireAccess(await this.access.project(command.customerId, project, 'edit'))
      if (project.status === ProjectStatus.published) return project
      requireAccess(project.status === ProjectStatus.draft)
      worksheet(project.worksheet)
      if (!(await this.categories.contains([project.categoryId]))) throw new UnknownCategoryError()
      if (project.photos.length)
        requireAccess(await this.images.owns(command.customerId, project.photos))
      const customer = await this.customerRepository.getForUpdate(project.customerId)
      if (!customer.publishProject(project)) throw new IncompleteProjectError()
      await this.customerRepository.save(customer)
      return project
    })
    requireAccess(await this.permissions.orderChanged(command.projectId))
    return result
  }

  async completeProject(command: CompleteProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    return this.projectRepository.change(command.projectId, async (project) => {
      requireAccess(
        project.status === ProjectStatus.performed &&
          (await this.access.project(command.customerId, project, 'edit'))
      )
      const reply = await this.replyRepository.getById(project.selectedReplyId)
      requireAccess(
        reply.projectId === project.id &&
          reply.status === ReplyStatus.performed &&
          (await this.access.reply(reply.id, command.customerId))
      )
      const customer = await this.customerRepository.getForUpdate(project.customerId)
      const review = customer.completeProject(project, reply, command.rating, command.comment)
      await this.customerRepository.save(customer)
      await this.reviewRepository.save(review)
      await this.replyRepository.save(reply)
      return review
    })
  }
}

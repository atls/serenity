import { Inject }                 from '@nestjs/common'
import { Injectable }             from '@nestjs/common'

import { ProjectStatus }          from '@collaboration/domain'
import { ReplyStatus }            from '@collaboration/domain'
import { Address }                from '@collaboration/domain'
import { CustomerRepository }     from '@collaboration/persistence'
import { ProjectRepository }      from '@collaboration/persistence'
import { ReplyRepository }        from '@collaboration/persistence'
import { ReviewRepository }       from '@collaboration/persistence'

import { OrderAccess }            from '../../permissions/order-access.js'
import { Images }                 from '../../permissions/ports/images.js'
import { PermissionSynchronizer } from '../../permissions/synchronize.js'
import { CompleteProjectCommand } from '../commands/complete.js'
import { CreateProjectCommand }   from '../commands/create.js'
import { PublishProjectCommand }  from '../commands/publish.js'
import { ProjectNumbers }         from '../numbers.js'
import { requireAccess }          from '../../permissions/order-access.js'

@Injectable()
export class CustomerOrders {
  constructor(
    @Inject(PermissionSynchronizer) private readonly permissions: PermissionSynchronizer,
    @Inject(Images) private readonly images: Images,
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(CustomerRepository) private readonly customerRepository: CustomerRepository,
    @Inject(ProjectRepository) private readonly projectRepository: ProjectRepository,
    @Inject(ReplyRepository) private readonly replyRepository: ReplyRepository,
    @Inject(ReviewRepository) private readonly reviewRepository: ReviewRepository,
    @Inject(ProjectNumbers) private readonly numbers: ProjectNumbers
  ) {}

  async createProject(command: CreateProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    if (command.photos.length)
      requireAccess(await this.images.owns(command.customerId, command.photos))
    const customer = await this.customerRepository.getById(command.customerId)
    const projectId = await this.numbers.generate()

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

    await this.projectRepository.save(project)
    requireAccess(await this.permissions.orderChanged(project.id))

    return project
  }

  async publishProject(command: PublishProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    const result = await this.projectRepository.change(command.projectId, async (project) => {
      requireAccess(
        project.status === ProjectStatus.draft &&
          (await this.access.project(command.customerId, project, 'edit'))
      )
      const customer = await this.customerRepository.getById(project.customerId)
      if (project.photos.length)
        requireAccess(await this.images.owns(command.customerId, project.photos))
      customer.publishProject(project)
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
      const customer = await this.customerRepository.getById(project.customerId)
      const review = customer.completeProject(project, reply, command.rating, command.comment)
      await this.customerRepository.save(customer)
      await this.reviewRepository.save(review)
      await this.replyRepository.save(reply)
      return review
    })
  }
}

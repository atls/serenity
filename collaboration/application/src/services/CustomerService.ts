import { Inject }                   from '@nestjs/common'
import { Injectable }               from '@nestjs/common'

import { ProjectStatus }            from '@collaboration/domain'
import { ReplyStatus }              from '@collaboration/domain'
import { Address }                  from '@collaboration/domain'
import { CustomerEntityRepository } from '@collaboration/persistence'
import { ProjectEntityRepository }  from '@collaboration/persistence'
import { ReplyEntityRepository }    from '@collaboration/persistence'
import { ReviewEntityRepository }   from '@collaboration/persistence'
import { InvalidGrpcFieldsError }   from '@protos/common/grpc-validation'
import { ImageOwnership }           from '@protos/files/images'

import { CompleteProjectCommand }   from '../commands/index.js'
import { CreateProjectCommand }     from '../commands/index.js'
import { PublishProjectCommand }    from '../commands/index.js'
import { OrderAccess }              from '../permissions/order-access.js'
import { PermissionSynchronizer }   from '../permissions/permission-synchronizer.js'
import { CategoryLookup }           from './CategoryLookup.js'
import { ProjectIdService }         from './ProjectIdService.js'
import { requireAccess }            from '../permissions/order-access.js'
import { worksheet }                from './worksheet.js'

@Injectable()
export class CustomerService {
  constructor(
    @Inject(CategoryLookup) private readonly categories: CategoryLookup,
    @Inject(ImageOwnership) private readonly images: ImageOwnership,
    @Inject(PermissionSynchronizer) private readonly permissions: PermissionSynchronizer,
    @Inject(OrderAccess) private readonly access: OrderAccess,
    @Inject(CustomerEntityRepository) private readonly customerRepository: CustomerEntityRepository,
    @Inject(ProjectEntityRepository) private readonly projectRepository: ProjectEntityRepository,
    @Inject(ReplyEntityRepository) private readonly replyRepository: ReplyEntityRepository,
    @Inject(ReviewEntityRepository) private readonly reviewRepository: ReviewEntityRepository,
    @Inject(ProjectIdService) private readonly projectIdService: ProjectIdService
  ) {}

  async createProject(command: CreateProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    const answers = worksheet(command.worksheet)
    if (!(await this.categories.contains([command.categoryId])))
      throw new InvalidGrpcFieldsError({ category: 'Choose a valid category' })
    if (command.photos.length)
      requireAccess(await this.images.owns(command.customerId, command.photos))
    const customer = await this.customerRepository.getById(command.customerId)
    const projectId = await this.projectIdService.generate()

    const project = customer.createProject(
      projectId,
      command.name,
      command.categoryId,
      command.photos,
      new Address(command.address),
      command.beginningOfWork,
      command.budget,
      command.legalEntitiesOnly,
      answers,
      command.description
    )

    await this.projectRepository.save(project)
    await this.permissions.draftCreated(project.id)

    return project
  }

  async publishProject(command: PublishProjectCommand) {
    requireAccess(await this.access.role(command.customerId, 'customer'))
    const published = await this.projectRepository.change(command.projectId, async (project) => {
      requireAccess(await this.access.project(command.customerId, project, 'edit'))
      if (project.status === ProjectStatus.published) return project
      requireAccess(project.status === ProjectStatus.draft)
      worksheet(project.worksheet)
      if (!(await this.categories.contains([project.categoryId])))
        throw new InvalidGrpcFieldsError({ projectId: 'Choose a valid category' })
      if (project.photos.length)
        requireAccess(await this.images.owns(command.customerId, project.photos))
      const customer = await this.customerRepository.getForUpdate(project.customerId)
      if (!customer.publishProject(project))
        throw new InvalidGrpcFieldsError({
          projectId: 'Complete project details before publishing',
        })
      await this.customerRepository.save(customer)
      return project
    })
    await this.permissions.published(published.id)
    return published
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

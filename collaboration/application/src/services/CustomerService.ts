import { Inject }                   from '@nestjs/common'
import { Injectable }               from '@nestjs/common'

import { Address }                  from '@collaboration/domain'
import { CustomerEntityRepository } from '@collaboration/persistence'
import { ProjectEntityRepository }  from '@collaboration/persistence'
import { ReplyEntityRepository }    from '@collaboration/persistence'
import { ReviewEntityRepository }   from '@collaboration/persistence'

import { CompleteProjectCommand }   from '../commands/index.js'
import { CreateProjectCommand }     from '../commands/index.js'
import { PublishProjectCommand }    from '../commands/index.js'
import { ProjectIdService }         from './ProjectIdService.js'

@Injectable()
export class CustomerService {
  constructor(
    @Inject(CustomerEntityRepository) private readonly customerRepository: CustomerEntityRepository,
    @Inject(ProjectEntityRepository) private readonly projectRepository: ProjectEntityRepository,
    @Inject(ReplyEntityRepository) private readonly replyRepository: ReplyEntityRepository,
    @Inject(ReviewEntityRepository) private readonly reviewRepository: ReviewEntityRepository,
    @Inject(ProjectIdService) private readonly projectIdService: ProjectIdService
  ) {}

  async createProject(command: CreateProjectCommand) {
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
      command.worksheet,
      command.description
    )

    await this.projectRepository.save(project)

    return project
  }

  async publishProject(command: PublishProjectCommand) {
    const project = await this.projectRepository.getById(command.projectId)
    if (!project.isOwner(command.customerId)) return null
    const customer = await this.customerRepository.getById(project.customerId)

    customer.publishProject(project)

    await this.customerRepository.save(customer)
    await this.projectRepository.save(project)

    return project
  }

  async completeProject(command: CompleteProjectCommand) {
    const project = await this.projectRepository.getById(command.projectId)
    if (!project.isOwner(command.customerId)) return null
    const customer = await this.customerRepository.getById(project.customerId)
    const reply = await this.replyRepository.getById(project.selectedReplyId)

    const review = customer.completeProject(project, reply, command.rating, command.comment)

    await this.customerRepository.save(customer)
    await this.reviewRepository.save(review)
    await this.projectRepository.save(project)
    await this.replyRepository.save(reply)

    return review
  }
}

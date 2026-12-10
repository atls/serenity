import { MikroORM }                   from '@mikro-orm/core'
import { Inject }                     from '@nestjs/common'
import { Injectable }                 from '@nestjs/common'

import { Project as Aggregate }       from '@collaboration/domain'

import { Project }                    from '../entities/index.js'
import { DomainEventPublisher }       from '../events/index.js'
import { ProjectEntityNotFoundError } from './errors/project-entity-not-found.error.js'

@Injectable()
export class ProjectEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const em = this.orm.em.fork()
    const row = await em.findOne(Project, { id })
    if (!row) throw new ProjectEntityNotFoundError(id)
    return this.toAggregate(row)
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork()
    if (root.isDeleted()) {
      await em.nativeDelete(Project, { id: root.id })
    } else {
      const row = (await em.findOne(Project, { id: root.id })) ?? new Project()
      Object.assign(row, {
        id: root.id,
        version: root.version,
        customerId: root.customerId,
        name: root.name,
        categoryId: root.categoryId,
        budget: root.budget,
        legalEntitiesOnly: root.legalEntitiesOnly,
        beginningOfWork: root.beginningOfWork,
        description: root.description,
        photos: root.photos,
        worksheet: root.worksheet,
        status: root.status,
        selectedReplyId: root.selectedReplyId,
        replyCount: root.replyCount,
        address: root.address,
        publicationDate: root.publicationDate == null ? null : new Date(root.publicationDate),
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }

  private toAggregate(row: Project): Aggregate {
    return Object.assign(new Aggregate(row.id), {
      version: row.version,
      customerId: row.customerId,
      name: row.name,
      categoryId: row.categoryId,
      budget: row.budget,
      legalEntitiesOnly: row.legalEntitiesOnly,
      beginningOfWork: row.beginningOfWork,
      description: row.description,
      photos: row.photos,
      worksheet: row.worksheet,
      status: row.status,
      selectedReplyId: row.selectedReplyId,
      replyCount: row.replyCount,
      address: row.address,
      publicationDate: row.publicationDate?.getTime() ?? null,
    })
  }
}

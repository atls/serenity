import { MikroORM }                   from '@mikro-orm/core'
import { LockMode }                   from '@mikro-orm/core'
import { Inject }                     from '@nestjs/common'
import { Injectable }                 from '@nestjs/common'

import { ProjectPublished }           from '@collaboration/domain'
import { ProjectStatus }              from '@collaboration/domain'
import { Project as Aggregate }       from '@collaboration/domain'

import { Project }                    from '../entities/index.js'
import { ProjectId }                  from '../entities/project-id.js'
import { DomainEventPublisher }       from '../events/index.js'
import { ProjectPublication }         from '../events/project-publication.js'
import { ProjectEntityNotFoundError } from './errors/project-not-found.js'

@Injectable()
export class ProjectRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(ProjectPublication) private readonly publication: ProjectPublication,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async nextId() {
    const row = new ProjectId()
    await this.orm.em.fork().persist(row).flush()
    return row.build()
  }

  async list(
    filters: { id?: Array<string>; customerId?: Array<string> },
    includeDrafts: boolean,
    batch: { offset: number; limit: number }
  ) {
    const records = await this.orm.em.fork().find(
      Project,
      {
        ...(includeDrafts ? {} : { status: { $ne: ProjectStatus.draft } }),
        ...(filters.id?.length ? { id: { $in: filters.id } } : {}),
        ...(filters.customerId?.length ? { customerId: { $in: filters.customerId } } : {}),
      },
      { ...batch, orderBy: { id: 'asc' } }
    )
    return records.map((row) => this.toAggregate(row))
  }

  async getById(id: string): Promise<Aggregate> {
    const em = this.orm.em.fork()
    const row = await em.findOne(Project, { id })
    if (!row) throw new ProjectEntityNotFoundError(id)
    return this.toAggregate(row)
  }

  async change<T>(id: string, apply: (project: Aggregate) => Promise<T>): Promise<T> {
    const {
      root,
      result,
      events: notifications,
    } = await this.orm.em.fork().transactional(async (em) => {
      const row = await em.findOne(Project, { id }, { lockMode: LockMode.PESSIMISTIC_WRITE })
      if (!row) throw new ProjectEntityNotFoundError(id)
      const project = this.toAggregate(row)
      const value = await apply(project)
      if (project.version !== row.version || project.replyCount !== row.replyCount)
        await this.persist(project)
      const events = project.pullDomainEvents()
      if (events.some((event) => event.$name === ProjectPublished.NAME))
        await this.publication.enqueue(project.id)
      return { root: project, result: value, events }
    })
    await this.publish(root, notifications)
    return result
  }

  async save(root: Aggregate): Promise<void> {
    await this.persist(root)
    await this.publish(root)
  }

  private async persist(root: Aggregate) {
    const em = this.orm.em.fork({ keepTransactionContext: true })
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
  }

  private async publish(root: Aggregate, events = root.pullDomainEvents()) {
    if (root.status === ProjectStatus.draft) return
    await events.reduce(async (previous, event) => {
      await previous
      if (event.$name === ProjectPublished.NAME) await this.publication.deliver(root.id)
      else await this.publisher.publish(event)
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

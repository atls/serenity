import type { Address }                 from './Address.js'
import type { AggregateRootProperties } from './AggregateRoot.js'
import type { Reply }                   from './Reply.js'

import { ProjectCompleted }             from '../events/index.js'
import { ProjectCreated }               from '../events/index.js'
import { ProjectPublished }             from '../events/index.js'
import { ProjectReplyConfirmed }        from '../events/index.js'
import { ProjectReplyRejected }         from '../events/index.js'
import { ProjectSpecialistSelected }    from '../events/index.js'
import { ProjectUpdated }               from '../events/index.js'
import { AggregateRoot }                from './AggregateRoot.js'
import { BeginningOfWork }              from './BeginningOfWork.js'
import { ProjectStatus }                from './ProjectStatus.js'
import { ReplyStatus }                  from './ReplyStatus.js'
import { Review }                       from './Review.js'

export interface ProjectProperties extends AggregateRootProperties {
  customerId: string

  name: string

  categoryId: string

  description?: string

  photos: Array<string>

  address: Address | null

  beginningOfWork: BeginningOfWork | null

  budget: number

  legalEntitiesOnly: boolean

  worksheet: string

  status: ProjectStatus

  selectedReplyId?: string | null

  replyCount: number

  publicationDate?: number | null
}

export class Project extends AggregateRoot implements ProjectProperties {
  customerId: string

  name: string

  categoryId: string

  description?: string

  photos: Array<string>

  address: Address | null

  beginningOfWork: BeginningOfWork | null

  budget: number

  legalEntitiesOnly: boolean

  worksheet: string

  status: ProjectStatus = ProjectStatus.draft

  selectedReplyId?: string | null

  replyCount: number

  publicationDate?: number | null

  static create(
    id: string,
    customerId: string,
    name: string,
    categoryId: string,
    photos: Array<string>,
    address: Address,
    beginningOfWork: BeginningOfWork,
    budget: number,
    legalEntitiesOnly: boolean,
    worksheet: string,
    description?: string
  ): Project {
    const project = new Project(id)

    project.when(
      new ProjectCreated(
        project.id,
        customerId,
        name,
        categoryId,
        photos,
        address,
        beginningOfWork,
        budget,
        legalEntitiesOnly,
        worksheet,
        description
      )
    )

    return project
  }

  update(
    name: string,
    photos: Array<string>,
    address: Address,
    beginningOfWork: BeginningOfWork,
    budget: number,
    legalEntitiesOnly: boolean,
    worksheet: string,
    description?: string
  ) {
    this.when(
      new ProjectUpdated(
        this.id,
        name,
        photos,
        address,
        beginningOfWork,
        budget,
        legalEntitiesOnly,
        worksheet,
        description
      )
    )
  }

  changeReplyStatus(reply: Reply, status: ReplyStatus) {
    reply.changeStatus(status)
  }

  chooseSpecialist(reply: Reply) {
    if (this.status === ProjectStatus.published) {
      reply.changeStatus(ReplyStatus.chosen)

      this.when(new ProjectSpecialistSelected(this.id, reply.id))
    }
  }

  rejectReply(reply: Reply, specialistId: string) {
    if (!this.isSelected(reply, specialistId)) return false
    reply.changeStatus(ReplyStatus.rejected)
    this.when(new ProjectReplyRejected(this.id, reply.id))
    return true
  }

  confirmReply(reply: Reply, specialistId: string) {
    if (!this.isSelected(reply, specialistId)) return false
    reply.changeStatus(ReplyStatus.performed)
    this.when(new ProjectReplyConfirmed(this.id, reply.id))
    return true
  }

  publish() {
    if (
      this.status !== ProjectStatus.draft ||
      !this.name.trim() ||
      !this.categoryId.trim() ||
      !this.address?.formatted?.trim() ||
      this.beginningOfWork !== BeginningOfWork.soon ||
      !Number.isInteger(this.budget) ||
      this.budget < 0
    )
      return false
    this.when(new ProjectPublished(this.id))
    return true
  }

  complete(reply: Reply, rating: number, comment: string) {
    reply.changeStatus(ReplyStatus.completed)

    this.when(new ProjectCompleted(this.id))

    return Review.create(this.id, reply.id, this.customerId, reply.specialistId, rating, comment)
  }

  incrementReplyCount() {
    this.replyCount += 1
  }

  protected whenProjectCreated(event: ProjectCreated): void {
    this.customerId = event.customerId
    this.name = event.name
    this.categoryId = event.categoryId
    this.description = event.description
    this.photos = event.photos
    this.address = event.address
    this.beginningOfWork = event.beginningOfWork
    this.budget = event.budget
    this.legalEntitiesOnly = event.legalEntitiesOnly
    this.worksheet = event.worksheet
  }

  protected whenProjectUpdated(event: ProjectUpdated): void {
    this.name = event.name
    this.description = event.description
    this.photos = event.photos
    this.address = event.address
    this.beginningOfWork = event.beginningOfWork
    this.budget = event.budget
    this.legalEntitiesOnly = event.legalEntitiesOnly
    this.worksheet = event.worksheet
  }

  protected whenProjectSpecialistSelected(event: ProjectSpecialistSelected): void {
    this.selectedReplyId = event.replyId
    this.status = ProjectStatus.selected
  }

  protected whenProjectPublished(event: ProjectPublished): void {
    this.status = ProjectStatus.published
    this.publicationDate = new Date().getTime()
  }

  protected whenProjectCompleted(event: ProjectCompleted): void {
    this.status = ProjectStatus.completed
  }

  protected whenProjectReplyRejected(event: ProjectReplyRejected): void {
    this.status = ProjectStatus.published
    this.selectedReplyId = null
  }

  protected whenProjectReplyConfirmed(event: ProjectReplyConfirmed): void {
    this.status = ProjectStatus.performed
  }

  private isSelected(reply: Reply, specialistId: string) {
    return (
      this.status === ProjectStatus.selected &&
      this.selectedReplyId === reply.id &&
      reply.projectId === this.id &&
      reply.status === ReplyStatus.chosen &&
      Boolean(specialistId) &&
      reply.specialistId === specialistId
    )
  }
}

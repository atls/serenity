import type { Address }         from './Address.js'
import type { BeginningOfWork } from './BeginningOfWork.js'
import type { Reply }           from './Reply.js'

import { AggregateRoot }        from './AggregateRoot.js'
import { Project }              from './Project.js'

export class Customer extends AggregateRoot {
  openProjects: number

  completedProjects: number

  createProject(
    projectId: string,
    name: string,
    categoryId: string,
    photos: Array<string>,
    address: Address,
    beginningOfWork: BeginningOfWork,
    budget: number,
    legalEntitiesOnly: boolean,
    worksheet: string,
    description?: string
  ) {
    return Project.create(
      projectId,
      this.id,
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
  }

  publishProject(project: Project) {
    if (project.customerId !== this.id || !project.publish()) return false
    this.openProjects += 1
    return true
  }

  completeProject(project: Project, reply: Reply, rating: number, comment: string) {
    if (this.openProjects > 0) {
      this.openProjects -= 1
    }

    this.completedProjects += 1

    return project.complete(reply, rating, comment)
  }
}

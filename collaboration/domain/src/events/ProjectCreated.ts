import type { Address }         from '../model/index.js'
import type { BeginningOfWork } from '../model/index.js'

export class ProjectCreated {
  static readonly NAME = 'collaboration/project-created'

  $name = ProjectCreated.NAME

  $version = 0

  constructor(
    readonly projectId: string,
    readonly customerId: string,
    readonly name: string,
    readonly categoryId: string,
    readonly photos: Array<string>,
    readonly address: Address,
    readonly beginningOfWork: BeginningOfWork,
    readonly budget: number,
    readonly legalEntitiesOnly: boolean,
    readonly worksheet: string,
    readonly description?: string
  ) {}
}

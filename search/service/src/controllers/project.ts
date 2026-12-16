import type { search }       from '@protos/interfaces'

import { Controller }        from '@nestjs/common'
import { Inject }            from '@nestjs/common'
import { GrpcMethod }        from '@nestjs/microservices'
import { Client }            from 'typesense'

import { SearchCollections } from '../config.js'
import { filterValue }       from './search.js'
import { searchDocuments }   from './search.js'

@Controller()
export class ProjectSearchController {
  constructor(
    @Inject(Client) private readonly client: Client,
    @Inject(SearchCollections) private readonly collections: SearchCollections
  ) {}

  @GrpcMethod('SearchService', 'searchProjects')
  async searchProjects(request: search.SearchProjectsRequest) {
    const { filters } = request
    const conditions: Array<string> = ['status:!=draft']
    if (filters?.categoryId) conditions.push(`categoryId:=${filterValue(filters.categoryId)}`)
    if (filters?.status) conditions.push(`status:=${filterValue(filters.status)}`)
    return searchDocuments(
      this.client,
      this.collections.projects,
      'name,description,category',
      conditions,
      request
    )
  }
}

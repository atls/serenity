import type { search }       from '@protos/interfaces'

import { Controller }        from '@nestjs/common'
import { Inject }            from '@nestjs/common'
import { GrpcMethod }        from '@nestjs/microservices'
import { Client }            from 'typesense'

import { SearchCollections } from '../config.js'
import { filterValue }       from './search.js'
import { searchDocuments }   from './search.js'

@Controller()
export class SpecialistSearchController {
  constructor(
    @Inject(Client) private readonly client: Client,
    @Inject(SearchCollections) private readonly collections: SearchCollections
  ) {}

  @GrpcMethod('SearchService', 'searchSpecialists')
  async searchSpecialists(request: search.SearchSpecialistsRequest) {
    const { filters } = request
    const conditions: Array<string> = []
    if (filters?.specialisationId)
      conditions.push(`specialisationId:=${filterValue(filters.specialisationId)}`)

    return searchDocuments(
      this.client,
      this.collections.specialists,
      'description,specialisation',
      conditions,
      request
    )
  }
}

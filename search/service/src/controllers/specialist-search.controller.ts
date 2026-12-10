import type { estypes }         from '@elastic/elasticsearch'
import { Inject }               from '@nestjs/common'
/* eslint-disable no-underscore-dangle */
import { Controller }           from '@nestjs/common'
import { ElasticsearchService } from '@nestjs/elasticsearch'
import { GrpcMethod }           from '@nestjs/microservices'

@Controller()
export class SpecialistSearchController {
  constructor(
    @Inject(ElasticsearchService) private readonly elasticsearchService: ElasticsearchService
  ) {}

  @GrpcMethod('SearchService', 'searchSpecialists')
  async searchSpecialists({
    query,
    filters,
  }: {
    query?: string
    filters?: { specialisationId?: string }
  }) {
    const filter: Array<estypes.QueryDslQueryContainer> = []
    if (filters?.specialisationId)
      filter.push({ term: { specialisationId: filters.specialisationId } })
    const { body } = await this.elasticsearchService.search<estypes.SearchResponse>({
      index: 'specialists',
      body: {
        query: {
          bool: {
            must: query
              ? [{ multi_match: { query, fields: ['description', 'specialisation'] } }]
              : [],
            filter,
          },
        },
      },
    })
    const rows = body.hits.hits.map((hit) => ({ id: hit._id, score: hit._score ?? 0 }))
    return {
      rows,
    }
  }
}

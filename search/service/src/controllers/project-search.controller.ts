import type { estypes }         from '@elastic/elasticsearch'
import { Inject }               from '@nestjs/common'
/* eslint-disable no-underscore-dangle */
import { Controller }           from '@nestjs/common'
import { ElasticsearchService } from '@nestjs/elasticsearch'
import { GrpcMethod }           from '@nestjs/microservices'

@Controller()
export class ProjectSearchController {
  constructor(
    @Inject(ElasticsearchService) private readonly elasticsearchService: ElasticsearchService
  ) {}

  @GrpcMethod('SearchService', 'searchProjects')
  async searchProjects({
    query,
    filters,
  }: {
    query?: string
    filters?: { categoryId?: string; status?: string }
  }) {
    const filter: Array<estypes.QueryDslQueryContainer> = []
    if (filters?.categoryId) filter.push({ term: { categoryId: filters.categoryId } })
    if (filters?.status) filter.push({ term: { status: filters.status } })
    const { body } = await this.elasticsearchService.search<estypes.SearchResponse>({
      index: 'projects',
      body: {
        query: {
          bool: {
            must: query
              ? [{ multi_match: { query, fields: ['name', 'description', 'category'] } }]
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

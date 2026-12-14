import type { OnModuleInit }    from '@nestjs/common'

import { Inject }               from '@nestjs/common'
import { Injectable }           from '@nestjs/common'
import { ElasticsearchService } from '@nestjs/elasticsearch'

@Injectable()
export class ProjectIndexService implements OnModuleInit {
  constructor(
    @Inject(ElasticsearchService) private readonly elasticsearchService: ElasticsearchService
  ) {}

  async onModuleInit() {
    await this.createIndex()
    await this.putMapping()
  }

  async createIndex() {
    const client = this.elasticsearchService

    const { body: exists } = await client.indices.exists({ index: 'projects' })

    if (!exists) {
      await client.indices.create({ index: 'projects' })
    }
  }

  async putMapping() {
    const client = this.elasticsearchService

    const mapping = {
      properties: {
        name: {
          type: 'text' as const,
        },
        description: {
          type: 'text' as const,
        },
        status: {
          type: 'text' as const,
        },
        category: {
          type: 'text' as const,
        },
        categoryId: {
          type: 'text' as const,
        },
      },
    }

    await client.indices.putMapping({
      index: 'projects',
      body: mapping,
    })
  }
}

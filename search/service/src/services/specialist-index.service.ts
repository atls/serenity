import type { OnModuleInit }    from '@nestjs/common'

import { Inject }               from '@nestjs/common'
import { Injectable }           from '@nestjs/common'
import { ElasticsearchService } from '@nestjs/elasticsearch'

@Injectable()
export class SpecialistIndexService implements OnModuleInit {
  constructor(
    @Inject(ElasticsearchService) private readonly elasticsearchService: ElasticsearchService
  ) {}

  async onModuleInit() {
    await this.createIndex()
    await this.putMapping()
  }

  async createIndex() {
    const client = this.elasticsearchService

    const { body: exists } = await client.indices.exists({ index: 'specialists' })

    if (!exists) {
      await client.indices.create({ index: 'specialists' })
    }
  }

  async putMapping() {
    const client = this.elasticsearchService

    const mapping = {
      properties: {
        description: {
          type: 'text' as const,
        },
        specialisation: {
          type: 'text' as const,
        },
        specialisationId: {
          type: 'text' as const,
        },
      },
    }

    await client.indices.putMapping({
      index: 'specialists',
      body: mapping,
    })
  }
}

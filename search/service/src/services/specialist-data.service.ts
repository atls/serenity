import type { OnModuleInit }                           from '@nestjs/common'
import type { ClientGrpc }                             from '@nestjs/microservices'
import type { catalog }                                from '@protos/interfaces'
import type { collaboration }                          from '@protos/interfaces'

import { Inject }                                      from '@nestjs/common'
import { Injectable }                                  from '@nestjs/common'
import { ElasticsearchService }                        from '@nestjs/elasticsearch'
import { Client }                                      from '@nestjs/microservices'

import { clientOptions as catalogClientOptions }       from '@protos/catalog'
import { clientOptions as collaborationClientOptions } from '@protos/collaboration'

@Injectable()
export class SpecialistDataService implements OnModuleInit {
  @Client(catalogClientOptions)
  private readonly catalogClient: ClientGrpc

  @Client(collaborationClientOptions)
  private readonly collaborationClient: ClientGrpc

  private catalogService: catalog.CatalogService

  private collaborationService: collaboration.CollaborationService

  constructor(
    @Inject(ElasticsearchService) private readonly elasticsearchService: ElasticsearchService
  ) {}

  onModuleInit() {
    this.catalogService = this.catalogClient.getService<catalog.CatalogService>('CatalogService')

    this.collaborationService =
      this.collaborationClient.getService<collaboration.CollaborationService>(
        'CollaborationService'
      )
  }

  async handle(specialistId: string): Promise<void> {
    const specialists = await this.collaborationService
      .getSpecialists({ filters: { id: [specialistId] } })
      .toPromise()
    const specialist = specialists?.rows?.[0]
    if (!specialist?.id) throw new Error('Specialist was not found')
    const ids = [
      ...(specialist.specialisation?.main ?? []),
      ...(specialist.specialisation?.additional ?? []),
    ]
    const categories = ids.length
      ? ((await this.catalogService.getCategories({ filters: { id: ids } }).toPromise())?.rows ??
        [])
      : []
    const body = {
      description: specialist.description,
      specialisation: categories.map((category) => category.name),
      specialisationId: categories.map((category) => category.id),
    }
    await this.elasticsearchService.index({
      index: 'specialists',

      id: specialist.id,
      body,
    })
  }
}

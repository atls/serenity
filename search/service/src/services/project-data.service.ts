import type { OnModuleInit }                           from '@nestjs/common'
import type { ClientGrpc }                             from '@nestjs/microservices'
import type { catalog }                                from '@protos/interfaces'
import type { collaboration }                          from '@protos/interfaces'

import { Inject }                                      from '@nestjs/common'
import { Injectable }                                  from '@nestjs/common'
import { ElasticsearchService }                        from '@nestjs/elasticsearch'
import { Client }                                      from '@nestjs/microservices'
import { firstValueFrom }                              from 'rxjs'

import { clientOptions as catalogClientOptions }       from '@protos/catalog'
import { clientOptions as collaborationClientOptions } from '@protos/collaboration'

@Injectable()
export class ProjectDataService implements OnModuleInit {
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

  async handle(projectId: string): Promise<void> {
    const projects = await firstValueFrom(
      this.collaborationService.getProjects({ filters: { id: [projectId] } })
    )
    const project = projects.rows?.[0]
    if (!project?.id || !project.categoryId) throw new Error('Project or category ID is missing')
    const categories = await firstValueFrom(
      this.catalogService.getCategories({ filters: { id: [project.categoryId] } })
    )
    const category = categories.rows?.[0]
    if (!category) throw new Error('Project category was not found')
    const body = {
      name: project.name,
      description: project.description,
      status: project.status,
      category: category.name,
      categoryId: category.id,
    }

    await this.elasticsearchService.index({
      index: 'projects',

      id: project.id,
      body,
    })
  }
}

import type { OnModuleInit }                           from '@nestjs/common'
import type { ClientGrpc }                             from '@nestjs/microservices'
import type { catalog }                                from '@protos/interfaces'
import type { collaboration }                          from '@protos/interfaces'

import { Inject }                                      from '@nestjs/common'
import { Injectable }                                  from '@nestjs/common'
import { Client }                                      from '@nestjs/microservices'
import { Client as TypesenseClient }                   from 'typesense'
import { firstValueFrom }                              from 'rxjs'

import { clientOptions as catalogClientOptions }       from '@protos/catalog'
import { clientOptions as collaborationClientOptions } from '@protos/collaboration'

import { SearchCollections }                           from '../config.js'
import { IncompleteDocumentError }                     from './errors/incomplete-document.error.js'
import { removeDocument }                              from './remove-document.js'

@Injectable()
export class ProjectDataService implements OnModuleInit {
  @Client(catalogClientOptions)
  private readonly catalogClient: ClientGrpc

  @Client(collaborationClientOptions)
  private readonly collaborationClient: ClientGrpc

  private catalogService: catalog.CatalogService

  private collaborationService: collaboration.CollaborationService

  constructor(
    @Inject(TypesenseClient) private readonly client: TypesenseClient,
    @Inject(SearchCollections) private readonly collections: SearchCollections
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
    const index = this.collections.projects
    if (!project || project.status === 'draft') {
      await removeDocument(this.client, index, projectId)
      return
    }
    if (project.id !== projectId || !project.categoryId || !project.name || !project.status)
      throw new IncompleteDocumentError()
    const categories = await firstValueFrom(
      this.catalogService.getCategories({ filters: { id: [project.categoryId] } })
    )
    const category = categories.rows?.[0]
    if (!category?.name || category.id !== project.categoryId) throw new IncompleteDocumentError()
    const body = {
      name: project.name,
      description: project.description ?? '',
      status: project.status,
      category: category.name,
      categoryId: category.id,
    }

    await this.client
      .collections(index)
      .documents()
      .upsert({ id: projectId, ...body })
  }
}

import type { ClientGrpc }           from '@nestjs/microservices'
import type { catalog }              from '@protos/interfaces'
import type { collaboration }        from '@protos/interfaces'

import { Inject }                    from '@nestjs/common'
import { Injectable }                from '@nestjs/common'
import { Client as TypesenseClient } from 'typesense'

import { SearchCollections }         from '../config.js'
import { IncompleteDocumentError }   from './errors/incomplete-document.error.js'
import { rebuild }                   from './rebuild.js'
import { removeDocument }            from './remove-document.js'
import { readSource }                from './sources.js'
import { catalogClient }             from './sources.js'
import { collaborationClient }       from './sources.js'

@Injectable()
export class ProjectDataService {
  private readonly catalogService: catalog.CatalogService

  private readonly collaborationService: collaboration.CollaborationService

  constructor(
    @Inject(TypesenseClient) private readonly client: TypesenseClient,
    @Inject(SearchCollections) private readonly collections: SearchCollections,
    @Inject(catalogClient) categories: ClientGrpc,
    @Inject(collaborationClient) source: ClientGrpc
  ) {
    this.catalogService = categories.getService<catalog.CatalogService>('CatalogService')
    this.collaborationService =
      source.getService<collaboration.CollaborationService>('CollaborationService')
  }

  async rebuild() {
    await rebuild(
      this.client,
      this.collections.projects,
      (pager) => this.collaborationService.getProjects({ pager }),
      async (id) => this.handle(id)
    )
  }

  async handle(projectId: string): Promise<void> {
    const projects = await readSource(
      this.collaborationService.getProjects({ filters: { id: [projectId] } })
    )
    if (!projects.rows || projects.rows.length > 1) throw new IncompleteDocumentError()
    const project = projects.rows.at(0)
    const index = this.collections.projects
    if (!project || project.status === 'draft') {
      await removeDocument(this.client, index, projectId)
      return
    }
    if (project.id !== projectId || !project.categoryId || !project.name || !project.status)
      throw new IncompleteDocumentError()
    const categories = await readSource(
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

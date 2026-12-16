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
export class SpecialistDataService {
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
      this.collections.specialists,
      (pager) => this.collaborationService.getSpecialists({ pager }),
      async (id) => this.handle(id)
    )
  }

  async handle(specialistId: string): Promise<void> {
    const specialists = await readSource(
      this.collaborationService.getSpecialists({ filters: { id: [specialistId] } })
    )
    if (!specialists.rows || specialists.rows.length > 1) throw new IncompleteDocumentError()
    const specialist = specialists.rows.at(0)
    const index = this.collections.specialists
    if (!specialist) {
      await removeDocument(this.client, index, specialistId)
      return
    }
    if (specialist.id !== specialistId) throw new IncompleteDocumentError()
    const ids = [
      ...(specialist.specialisation?.main ?? []),
      ...(specialist.specialisation?.additional ?? []),
    ]
    const categories = ids.length
      ? ((await readSource(this.catalogService.getCategories({ filters: { id: ids } }))).rows ?? [])
      : []
    if (ids.some((id) => !categories.some((category) => category.id === id && category.name)))
      throw new IncompleteDocumentError()
    const body = {
      description: specialist.description ?? '',
      specialisation: categories.flatMap((category) => (category.name ? [category.name] : [])),
      specialisationId: ids,
    }
    await this.client
      .collections(index)
      .documents()
      .upsert({ id: specialistId, ...body })
  }
}

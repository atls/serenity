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
export class SpecialistDataService implements OnModuleInit {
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

  async handle(specialistId: string): Promise<void> {
    const specialists = await firstValueFrom(
      this.collaborationService.getSpecialists({ filters: { id: [specialistId] } })
    )
    const specialist = specialists.rows?.[0]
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
      ? ((await firstValueFrom(this.catalogService.getCategories({ filters: { id: ids } }))).rows ??
        [])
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

import type { ClientGrpc }    from '@nestjs/microservices'

import { Injectable }         from '@nestjs/common'
import { OnModuleInit }       from '@nestjs/common'
import { Query }              from '@nestjs/graphql'
import { Client }             from '@nestjs/microservices'

import { clientOptions }      from '@protos/catalog'
import { catalog }            from '@protos/interfaces'

import { CategoryGroupsList } from '../types/index.js'

@Injectable()
export class CategoryGroupQueries implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private catalogService: catalog.CatalogService

  onModuleInit() {
    this.catalogService = this.client.getService<catalog.CatalogService>('CatalogService')
  }

  @Query((returns) => CategoryGroupsList)
  categoryGroups() {
    return this.catalogService.getCategoryGroups({})
  }
}

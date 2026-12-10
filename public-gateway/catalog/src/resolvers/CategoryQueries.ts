import type { ClientGrpc } from '@nestjs/microservices'

import { Injectable }      from '@nestjs/common'
import { OnModuleInit }    from '@nestjs/common'
import { Query }           from '@nestjs/graphql'
import { Client }          from '@nestjs/microservices'

import { clientOptions }   from '@protos/catalog'
import { catalog }         from '@protos/interfaces'

import { CategoriesList }  from '../types/index.js'

@Injectable()
export class CategoryQueries implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private catalogService: catalog.CatalogService

  @Query((returns) => CategoriesList)
  categories() {
    return this.catalogService.getCategories({})
  }

  onModuleInit() {
    this.catalogService = this.client.getService<catalog.CatalogService>('CatalogService')
  }
}

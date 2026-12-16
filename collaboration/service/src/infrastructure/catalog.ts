import type { ClientGrpc } from '@nestjs/microservices'
import type { catalog }    from '@protos/interfaces'

import { Inject }          from '@nestjs/common'
import { Injectable }      from '@nestjs/common'
import { isUUID }          from 'class-validator'
import { firstValueFrom }  from 'rxjs'
import { timeout }         from 'rxjs'

export const catalogClient = Symbol('CatalogService')

@Injectable()
export class CategoryLookup {
  constructor(@Inject(catalogClient) private readonly client: ClientGrpc) {}

  async contains(ids: Array<string>) {
    if (!ids.length || ids.some((id) => !isUUID(id))) return false
    const keys = [...new Set(ids)]
    const service = this.client.getService<catalog.CatalogService>('CatalogService')
    const { rows } = await firstValueFrom(
      service.getCategories({ filters: { id: keys } }).pipe(timeout(5000))
    )
    const found = new Set(rows?.map((category) => category.id))
    return keys.every((id) => found.has(id))
  }
}

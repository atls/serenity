import type { Observable }                from 'rxjs'

import { ClientsModule }                  from '@nestjs/microservices'
import { firstValueFrom }                 from 'rxjs'
import { timeout }                        from 'rxjs'

import { clientOptions as catalog }       from '@protos/catalog'
import { clientOptions as collaboration } from '@protos/collaboration'

export const catalogClient = Symbol('CatalogService')
export const collaborationClient = Symbol('CollaborationService')

export const sources = ClientsModule.register([
  { name: catalogClient, ...catalog },
  { name: collaborationClient, ...collaboration },
])

const sourceTimeout = 5000

export const readSource = async <T>(result: Observable<T>) =>
  firstValueFrom(result.pipe(timeout(sourceTimeout)))

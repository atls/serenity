import type { ClientGrpc } from '@nestjs/microservices'
import type { files }      from '@protos/interfaces'

import { Inject }          from '@nestjs/common'
import { Injectable }      from '@nestjs/common'
import { firstValueFrom }  from 'rxjs'
import { timeout }         from 'rxjs'

export const filesClient = Symbol('FilesService')

@Injectable()
export class ImageOwnership {
  constructor(@Inject(filesClient) private readonly client: ClientGrpc) {}

  async owns(ownerId: string, ids: Array<string>) {
    if (!ownerId || !ids.length) return false
    const service = this.client.getService<files.FilesService>('FilesService')
    const result = await firstValueFrom(service.ownsImages({ ownerId, ids }).pipe(timeout(5000)))
    return result.allowed === true
  }
}

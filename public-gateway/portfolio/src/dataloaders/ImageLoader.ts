import type { ClientGrpc }  from '@nestjs/microservices'

import { NestDataLoader }   from '@atls/nestjs-dataloader'
import { Injectable }       from '@nestjs/common'
import { OnModuleInit }     from '@nestjs/common'
import { Client }           from '@nestjs/microservices'
import { firstValueFrom }   from 'rxjs'
import { map }              from 'rxjs'
import DataLoader           from 'dataloader'

import { clientOptions }    from '@protos/files'
import { files }            from '@protos/interfaces'

import { orderResultByKey } from './orderResultByKey.js'

@Injectable()
export class ImageLoader implements NestDataLoader, OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private filesService: files.FilesService

  onModuleInit() {
    this.filesService = this.client.getService<files.FilesService>('FilesService')
  }

  async getImages(id: Array<string>) {
    return firstValueFrom(
      this.filesService
        .getFiles({ filters: { id } })
        .pipe(map((data) => orderResultByKey(id, data.rows)))
    )
  }

  generateDataLoader() {
    return new DataLoader(async (ids: ReadonlyArray<string>) => this.getImages([...ids]))
  }
}

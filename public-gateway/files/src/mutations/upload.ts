import type { ClientGrpc }       from '@nestjs/microservices'

import { Injectable }            from '@nestjs/common'
import { ForbiddenException }    from '@nestjs/common'
import { OnModuleInit }          from '@nestjs/common'
import { Args }                  from '@nestjs/graphql'
import { Context }               from '@nestjs/graphql'
import { Mutation }              from '@nestjs/graphql'
import { Client }                from '@nestjs/microservices'
import { status }                from '@grpc/grpc-js'
import { firstValueFrom }        from 'rxjs'

import { clientOptions }         from '@protos/files'
import { files }                 from '@protos/interfaces'

import { ConfirmUploadInput }    from '../inputs/index.js'
import { CreateUploadInput }     from '../inputs/index.js'
import { ConfirmUploadResponse } from '../types/index.js'
import { CreateUploadResponse }  from '../types/index.js'

@Injectable()
export class UploadMutations implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private fileService: files.FilesService

  @Mutation((returns) => CreateUploadResponse)
  createUpload(@Args('input') input: CreateUploadInput, @Context('user') ownerId: string) {
    return this.fileService.createUpload({ ...input, ownerId })
  }

  @Mutation((returns) => ConfirmUploadResponse)
  async confirmUpload(@Args('input') input: ConfirmUploadInput, @Context('user') ownerId: string) {
    try {
      return await firstValueFrom(this.fileService.confirmUpload({ ...input, ownerId }))
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === status.PERMISSION_DENIED)
        throw new ForbiddenException()
      throw error
    }
  }

  onModuleInit() {
    this.fileService = this.client.getService<files.FilesService>('FilesService')
  }
}

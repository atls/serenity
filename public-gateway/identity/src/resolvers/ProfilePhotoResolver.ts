import type { ClientGrpc } from '@nestjs/microservices'
import type { identity }   from '@protos/interfaces'

import { Injectable }      from '@nestjs/common'
import { OnModuleInit }    from '@nestjs/common'
import { ResolveField }    from '@nestjs/graphql'
import { Root }            from '@nestjs/graphql'
import { Resolver }        from '@nestjs/graphql'
import { Client }          from '@nestjs/microservices'
import { map }             from 'rxjs'

import { clientOptions }   from '@protos/files'
import { files }           from '@protos/interfaces'

import { Profile }         from '../types/index.js'

@Injectable()
@Resolver(() => Profile)
export class ProfilePhotoResolver implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private filesService: files.FilesService

  @ResolveField()
  photo(@Root() profile: identity.Profile) {
    if (!profile.photo?.id) {
      return null
    }

    return this.filesService
      .getFiles({ filters: { id: [profile.photo.id] } })
      .pipe(map((data) => data.rows?.[0] ?? null))
  }

  onModuleInit() {
    this.filesService = this.client.getService<files.FilesService>('FilesService')
  }
}

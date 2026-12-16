import type { ClientGrpc }  from '@nestjs/microservices'

import { NestDataLoader }   from '@atls/nestjs-dataloader'
import { Injectable }       from '@nestjs/common'
import { OnModuleInit }     from '@nestjs/common'
import { Client }           from '@nestjs/microservices'
import { firstValueFrom }   from 'rxjs'
import { map }              from 'rxjs'
import DataLoader           from 'dataloader'

import { clientOptions }    from '@protos/identity'
import { identity }         from '@protos/interfaces'

import { orderResultByKey } from './orderResultByKey.js'

function publicUser({ id, profile }: identity.User) {
  return {
    id,
    profile: profile && {
      type: profile.type,
      photo: profile.photo,
      personalInformation: {
        firstName: profile.personalInformation?.firstName ?? '',
        lastName: profile.personalInformation?.lastName ?? '',
      },
    },
  }
}

@Injectable()
export class UserLoader implements NestDataLoader, OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private identityService: identity.IdentityService

  onModuleInit() {
    this.identityService = this.client.getService<identity.IdentityService>('IdentityService')
  }

  async getUsers(id: Array<string>) {
    return firstValueFrom(
      this.identityService
        .getUsers({ filters: { id } })
        .pipe(map((data) => orderResultByKey(id, data.rows?.map(publicUser))))
    )
  }

  generateDataLoader() {
    return new DataLoader(async (ids: ReadonlyArray<string>) => this.getUsers([...ids]))
  }
}

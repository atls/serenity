import type { ClientGrpc }  from '@nestjs/microservices'

import { NestDataLoader }   from '@atls/nestjs-dataloader'
import { Injectable }       from '@nestjs/common'
import { OnModuleInit }     from '@nestjs/common'
import { Client }           from '@nestjs/microservices'
import { firstValueFrom }   from 'rxjs'
import DataLoader           from 'dataloader'

import { clientOptions }    from '@protos/identity'
import { identity }         from '@protos/interfaces'

import { orderResultByKey } from './orderResultByKey.js'

@Injectable()
export class UserLoader implements NestDataLoader, OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private identityService: identity.IdentityService

  onModuleInit() {
    this.identityService = this.client.getService<identity.IdentityService>('IdentityService')
  }

  async getUsers(id: Array<string>) {
    const { rows } = await firstValueFrom(this.identityService.getUsers({ filters: { id } }))
    return orderResultByKey(id, rows).map((row) => {
      if (!row) return undefined
      const { profile } = row
      return {
        id: row.id,
        profile: profile && {
          type: profile.type,
          personalInformation: profile.personalInformation,
          photo: profile.photo,
          website: profile.website,
        },
      }
    })
  }

  generateDataLoader() {
    return new DataLoader(async (ids: ReadonlyArray<string>) => this.getUsers([...ids]), {
      maxBatchSize: 1000,
    })
  }
}

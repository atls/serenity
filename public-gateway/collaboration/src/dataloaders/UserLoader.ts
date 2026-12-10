import type { ClientGrpc }  from '@nestjs/microservices'

import { NestDataLoader }   from '@atls/nestjs-dataloader'
import { Injectable }       from '@nestjs/common'
import { OnModuleInit }     from '@nestjs/common'
import { Client }           from '@nestjs/microservices'
import { map }              from 'rxjs'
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

  getUsers(id: string[]) {
    return this.identityService
      .getUsers({ filters: { id } })
      .pipe(map((data) => orderResultByKey(id, data.rows)))
      .toPromise()
  }

  generateDataLoader(): DataLoader<any, any> {
    // @ts-ignore
    return new DataLoader<string, identity.User>(this.getUsers.bind(this))
  }
}

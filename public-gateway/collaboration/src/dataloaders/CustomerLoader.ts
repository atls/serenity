import type { ClientGrpc }  from '@nestjs/microservices'

import { NestDataLoader }   from '@atls/nestjs-dataloader'
import { Injectable }       from '@nestjs/common'
import { OnModuleInit }     from '@nestjs/common'
import { Client }           from '@nestjs/microservices'
import { map }              from 'rxjs'
import DataLoader           from 'dataloader'

import { clientOptions }    from '@protos/collaboration'
import { collaboration }    from '@protos/interfaces'

import { orderResultByKey } from './orderResultByKey.js'

@Injectable()
export class CustomerLoader implements NestDataLoader, OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private collaborationService: collaboration.CollaborationService

  onModuleInit() {
    this.collaborationService =
      this.client.getService<collaboration.CollaborationService>('CollaborationService')
  }

  getCustomers(ids: string[]) {
    return this.collaborationService
      .getCustomers({ filters: { id: ids } })
      .pipe(map((data) => orderResultByKey(ids, data.rows)))
      .toPromise()
  }

  generateDataLoader(): DataLoader<any, any> {
    // @ts-ignore
    return new DataLoader<string, collaboration.Customer>(this.getCustomers.bind(this))
  }
}

import type { ClientGrpc }  from '@nestjs/microservices'

import { NestDataLoader }   from '@atls/nestjs-dataloader'
import { Injectable }       from '@nestjs/common'
import { OnModuleInit }     from '@nestjs/common'
import { Client }           from '@nestjs/microservices'
import { firstValueFrom }   from 'rxjs'
import { map }              from 'rxjs'
import DataLoader           from 'dataloader'

import { clientOptions }    from '@protos/hits'
import { hits }             from '@protos/interfaces'

import { orderResultByKey } from './orderResultByKey.js'

@Injectable()
export class CounterLoader implements NestDataLoader, OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private hitsService: hits.HitsService

  onModuleInit() {
    this.hitsService = this.client.getService<hits.HitsService>('HitsService')
  }

  async getCounters(ids: Array<string>) {
    return firstValueFrom(
      this.hitsService
        .getCounters({ filters: { id: ids } })
        .pipe(map((data) => orderResultByKey(ids, data.rows, 'id', 0)))
    )
  }

  generateDataLoader() {
    return new DataLoader(async (ids: ReadonlyArray<string>) => this.getCounters([...ids]))
  }
}

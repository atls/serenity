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
export class ActivityLoader implements NestDataLoader, OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private hitsService: hits.HitsService

  onModuleInit() {
    this.hitsService = this.client.getService<hits.HitsService>('HitsService')
  }

  async getActivities(id: Array<string>) {
    return firstValueFrom(
      this.hitsService
        .getActivities({ filters: { id } })
        .pipe(map((data) => orderResultByKey(id, data.rows)))
    )
  }

  generateDataLoader() {
    return new DataLoader(async (ids: ReadonlyArray<string>) => this.getActivities([...ids]))
  }
}

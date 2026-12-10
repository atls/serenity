import type { ClientGrpc } from '@nestjs/microservices'

import { NestDataLoader }  from '@atls/nestjs-dataloader'
import { Injectable }      from '@nestjs/common'
import { OnModuleInit }    from '@nestjs/common'
import { Client }          from '@nestjs/microservices'
import { firstValueFrom }  from 'rxjs'
import { map }             from 'rxjs'
import DataLoader          from 'dataloader'

import { portfolio }       from '@protos/interfaces'
import { clientOptions }   from '@protos/portfolio'

@Injectable()
export class PortfolioLoader implements NestDataLoader, OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private portfolioService: portfolio.PortfolioService

  onModuleInit() {
    this.portfolioService = this.client.getService<portfolio.PortfolioService>('PortfolioService')
  }

  getPortfolio = async (userIds: Array<string>) =>
    firstValueFrom(
      this.portfolioService
        .getPortfolio({ filters: { userId: userIds } })
        .pipe(
          map((data) => userIds.map((id) => (data.rows ?? []).filter((item) => item.userId === id)))
        )
    )

  generateDataLoader() {
    return new DataLoader(async (ids: ReadonlyArray<string>) => this.getPortfolio([...ids]))
  }
}

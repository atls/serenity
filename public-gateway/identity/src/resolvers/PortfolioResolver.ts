import type { ClientGrpc } from '@nestjs/microservices'

import { Injectable }      from '@nestjs/common'
import { OnModuleInit }    from '@nestjs/common'
import { Args }            from '@nestjs/graphql'
import { ResolveField }    from '@nestjs/graphql'
import { Resolver }        from '@nestjs/graphql'
import { Root }            from '@nestjs/graphql'
import { ID }              from '@nestjs/graphql'
import { Client }          from '@nestjs/microservices'
import { map }             from 'rxjs'

import { portfolio }       from '@protos/interfaces'
import { clientOptions }   from '@protos/portfolio'

import { User }            from '../types/index.js'

@Injectable()
@Resolver(() => User)
export class PortfolioResolver implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private portfolioService: portfolio.PortfolioService

  @ResolveField()
  portfolio(
    @Root()
    user: User,
    @Args({ name: 'id', nullable: true, type: () => ID })
    id: string
  ) {
    return this.portfolioService
      .getPortfolio({ filters: { userId: [user.id], id: id ? [id] : null } })
      .pipe(map((data) => data.rows ?? []))
  }

  onModuleInit() {
    this.portfolioService = this.client.getService<portfolio.PortfolioService>('PortfolioService')
  }
}

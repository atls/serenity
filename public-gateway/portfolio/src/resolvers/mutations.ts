import type { ClientGrpc }         from '@nestjs/microservices'

import { ForbiddenException }      from '@nestjs/common'
import { Injectable }              from '@nestjs/common'
import { OnModuleInit }            from '@nestjs/common'
import { Args }                    from '@nestjs/graphql'
import { Context }                 from '@nestjs/graphql'
import { Mutation }                from '@nestjs/graphql'
import { Client }                  from '@nestjs/microservices'
import { status }                  from '@grpc/grpc-js'
import { catchError }              from 'rxjs'

import { portfolio }               from '@protos/interfaces'
import { clientOptions }           from '@protos/portfolio'

import { CreatePortfolioInput }    from '../inputs/index.js'
import { UpdatePortfolioInput }    from '../inputs/index.js'
import { CreatePortfolioResponse } from '../types/index.js'
import { UpdatePortfolioResponse } from '../types/index.js'

const reportError = (error: unknown): never => {
  if (error instanceof Error && 'code' in error && error.code === status.PERMISSION_DENIED)
    throw new ForbiddenException()
  throw error
}

@Injectable()
export class PortfolioMutations implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private portfolioService: portfolio.PortfolioService

  @Mutation((returns) => CreatePortfolioResponse)
  createPortfolio(
    @Args('input')
    input: CreatePortfolioInput,
    @Context('user') userId: string
  ) {
    return this.portfolioService.createPortfolio({ ...input, userId }).pipe(catchError(reportError))
  }

  @Mutation((returns) => UpdatePortfolioResponse)
  updatePortfolio(
    @Args('input')
    input: UpdatePortfolioInput,
    @Context('user') userId: string
  ) {
    return this.portfolioService.updatePortfolio({ ...input, userId }).pipe(catchError(reportError))
  }

  onModuleInit() {
    this.portfolioService = this.client.getService<portfolio.PortfolioService>('PortfolioService')
  }
}

import { Controller }              from '@nestjs/common'
import { Inject }                  from '@nestjs/common'
import { GrpcMethod }              from '@nestjs/microservices'

import { PortfolioQueriesService } from '@portfolio/application'

@Controller()
export class PortfolioQueriesController {
  constructor(
    @Inject(PortfolioQueriesService) private readonly portfolioService: PortfolioQueriesService
  ) {}

  @GrpcMethod('PortfolioService', 'getPortfolio')
  getPortfolio({ filters }: { filters?: { id?: string[]; userId?: string[] } }) {
    return this.portfolioService.findAll(filters)
  }
}

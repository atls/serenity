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
  async getPortfolio({ filters }: { filters?: { id?: Array<string>; userId?: Array<string> } }) {
    return this.portfolioService.findAll(filters)
  }
}

import { Controller }    from '@nestjs/common'
import { Inject }        from '@nestjs/common'
import { GrpcMethod }    from '@nestjs/microservices'

import { ReadPortfolio } from '@portfolio/application'

@Controller()
export class PortfolioQueriesController {
  constructor(@Inject(ReadPortfolio) private readonly portfolio: ReadPortfolio) {}

  @GrpcMethod('PortfolioService', 'getPortfolio')
  async getPortfolio({ filters }: { filters?: { id?: Array<string>; userId?: Array<string> } }) {
    return this.portfolio.findAll(filters)
  }
}

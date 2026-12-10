import { Controller }                from '@nestjs/common'
import { Inject }                    from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { CreatePortfolioCommand }    from '@portfolio/application'
import { PortfolioService }          from '@portfolio/application'
import { UpdatePortfolioCommand }    from '@portfolio/application'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class PortfolioController {
  constructor(@Inject(PortfolioService) private readonly portfolioService: PortfolioService) {}

  @GrpcMethod('PortfolioService', 'createPortfolio')
  @UsePipes(grpcFieldValidation)
  async createPortfolio(request: CreatePortfolioCommand) {
    const result = await this.portfolioService.create(request)

    return {
      result,
    }
  }

  @GrpcMethod('PortfolioService', 'updatePortfolio')
  @UsePipes(grpcFieldValidation)
  async updatePortfolio(request: UpdatePortfolioCommand) {
    const result = await this.portfolioService.update(request)

    return {
      result,
    }
  }
}

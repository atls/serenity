import { Controller }                 from '@nestjs/common'
import { Inject }                     from '@nestjs/common'
import { UseFilters }                 from '@nestjs/common'
import { UsePipes }                   from '@nestjs/common'
import { RpcException }               from '@nestjs/microservices'
import { GrpcMethod }                 from '@nestjs/microservices'
import { status }                     from '@grpc/grpc-js'

import { PortfolioAccessDeniedError } from '@portfolio/application'
import { CreatePortfolioCommand }     from '@portfolio/application'
import { PortfolioService }           from '@portfolio/application'
import { UpdatePortfolioCommand }     from '@portfolio/application'
import { GrpcFieldValidationFilter }  from '@protos/common/grpc-validation'
import { grpcFieldValidation }        from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class PortfolioController {
  constructor(@Inject(PortfolioService) private readonly portfolioService: PortfolioService) {}

  @GrpcMethod('PortfolioService', 'createPortfolio')
  @UsePipes(grpcFieldValidation)
  async createPortfolio(request: CreatePortfolioCommand) {
    return this.write(this.portfolioService.create(request))
  }

  @GrpcMethod('PortfolioService', 'updatePortfolio')
  @UsePipes(grpcFieldValidation)
  async updatePortfolio(request: UpdatePortfolioCommand) {
    return this.write(this.portfolioService.update(request))
  }

  private async write(operation: ReturnType<PortfolioService['create']>) {
    try {
      return { result: await operation }
    } catch (error) {
      if (error instanceof PortfolioAccessDeniedError)
        throw new RpcException({ code: status.PERMISSION_DENIED, message: error.message })
      throw error
    }
  }
}

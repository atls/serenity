import { Controller }                 from '@nestjs/common'
import { Inject }                     from '@nestjs/common'
import { UseFilters }                 from '@nestjs/common'
import { UsePipes }                   from '@nestjs/common'
import { RpcException }               from '@nestjs/microservices'
import { GrpcMethod }                 from '@nestjs/microservices'
import { status }                     from '@grpc/grpc-js'

import { ReadPortfolio }              from '@portfolio/application'
import { EditPortfolio }              from '@portfolio/application'
import { PortfolioAccessDeniedError } from '@portfolio/domain'
import { GrpcFieldValidationFilter }  from '@protos/common/grpc-validation'
import { grpcFieldValidation }        from '@protos/common/grpc-validation'

import { CreatePortfolio }            from '../requests/create.js'
import { UpdatePortfolio }            from '../requests/update.js'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class PortfolioController {
  constructor(
    @Inject(EditPortfolio) private readonly portfolio: EditPortfolio,
    @Inject(ReadPortfolio) private readonly reader: ReadPortfolio
  ) {}

  @GrpcMethod('PortfolioService', 'createPortfolio')
  @UsePipes(grpcFieldValidation)
  async createPortfolio(request: CreatePortfolio) {
    return this.write(this.portfolio.create(request))
  }

  @GrpcMethod('PortfolioService', 'updatePortfolio')
  @UsePipes(grpcFieldValidation)
  async updatePortfolio(request: UpdatePortfolio) {
    return this.write(this.portfolio.update(request))
  }

  @GrpcMethod('PortfolioService', 'getPortfolio')
  async getPortfolio({ filters }: { filters?: { id?: Array<string>; userId?: Array<string> } }) {
    return this.reader.findAll(filters)
  }

  private async write(operation: ReturnType<EditPortfolio['create']>) {
    try {
      return { result: await operation }
    } catch (error) {
      if (error instanceof PortfolioAccessDeniedError)
        throw new RpcException({ code: status.PERMISSION_DENIED, message: error.message })
      throw error
    }
  }
}

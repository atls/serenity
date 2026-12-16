import { Inject }                    from '@nestjs/common'
import { Controller }                from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { ReadCustomers }             from '@collaboration/application'
import { CompleteProjectCommand }    from '@collaboration/application'
import { CreateProjectCommand }      from '@collaboration/application'
import { CustomerOrders }            from '@collaboration/application'
import { PublishProjectCommand }     from '@collaboration/application'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class CustomerController {
  constructor(
    @Inject(CustomerOrders) private readonly customers: CustomerOrders,
    @Inject(ReadCustomers) private readonly reader: ReadCustomers
  ) {}

  @GrpcMethod('CollaborationService', 'createProject')
  @UsePipes(grpcFieldValidation)
  async createProject(request: CreateProjectCommand) {
    const result = await this.customers.createProject(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'publishProject')
  @UsePipes(grpcFieldValidation)
  async publishProject(request: PublishProjectCommand) {
    const result = await this.customers.publishProject(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'completeProject')
  @UsePipes(grpcFieldValidation)
  async completeProject(request: CompleteProjectCommand) {
    const result = await this.customers.completeProject(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'getCustomers')
  async getCustomers({ filters }: { filters?: Parameters<ReadCustomers['findAll']>[0] }) {
    return this.reader.findAll(filters)
  }
}

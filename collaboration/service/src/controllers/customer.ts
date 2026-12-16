import { Inject }                    from '@nestjs/common'
import { Controller }                from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { UnknownCategoryError }      from '@collaboration/application'
import { ReadCustomers }             from '@collaboration/application'
import { CompleteProjectCommand }    from '@collaboration/application'
import { CustomerOrders }            from '@collaboration/application'
import { PublishProjectCommand }     from '@collaboration/application'
import { IncompleteProjectError }    from '@collaboration/domain'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

import { InvalidDetailsFilter }      from '../filters/invalid-details.js'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class CustomerController {
  constructor(
    @Inject(CustomerOrders) private readonly customers: CustomerOrders,
    @Inject(ReadCustomers) private readonly reader: ReadCustomers
  ) {}

  @GrpcMethod('CollaborationService', 'publishProject')
  @UseFilters(InvalidDetailsFilter)
  @UsePipes(grpcFieldValidation)
  async publishProject(request: PublishProjectCommand) {
    try {
      return { result: await this.customers.publishProject(request) }
    } catch (error) {
      if (error instanceof IncompleteProjectError) return { errors: { projectId: error.message } }
      if (error instanceof UnknownCategoryError)
        return { errors: { projectId: 'Choose a valid category' } }
      throw error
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

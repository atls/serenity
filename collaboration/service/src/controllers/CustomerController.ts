import { Inject }                    from '@nestjs/common'
import { Controller }                from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { CompleteProjectCommand }    from '@collaboration/application'
import { CreateProjectCommand }      from '@collaboration/application'
import { CustomerService }           from '@collaboration/application'
import { PublishProjectCommand }     from '@collaboration/application'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class CustomerController {
  constructor(@Inject(CustomerService) private readonly customerService: CustomerService) {}

  @GrpcMethod('CollaborationService', 'createProject')
  @UsePipes(grpcFieldValidation)
  async createProject(request: CreateProjectCommand) {
    const result = await this.customerService.createProject(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'publishProject')
  @UsePipes(grpcFieldValidation)
  async publishProject(request: PublishProjectCommand) {
    const result = await this.customerService.publishProject(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'completeProject')
  @UsePipes(grpcFieldValidation)
  async completeProject(request: CompleteProjectCommand) {
    const result = await this.customerService.completeProject(request)

    return {
      result,
    }
  }
}

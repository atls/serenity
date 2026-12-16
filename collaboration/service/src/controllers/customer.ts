import { Inject }                    from '@nestjs/common'
import { Controller }                from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { ReadCustomers }             from '@collaboration/application/customer'
import { CompleteProjectCommand }    from '@collaboration/application/project'
import { CreateProjectCommand }      from '@collaboration/application/project'
import { ProjectLifecycle }          from '@collaboration/application/project'
import { PublishProjectCommand }     from '@collaboration/application/project'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class CustomerController {
  constructor(
    @Inject(ProjectLifecycle) private readonly lifecycle: ProjectLifecycle,
    @Inject(ReadCustomers) private readonly reader: ReadCustomers
  ) {}

  @GrpcMethod('CollaborationService', 'createProject')
  @UsePipes(grpcFieldValidation)
  async createProject(request: CreateProjectCommand) {
    const result = await this.lifecycle.create(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'publishProject')
  @UsePipes(grpcFieldValidation)
  async publishProject(request: PublishProjectCommand) {
    const result = await this.lifecycle.publish(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'completeProject')
  @UsePipes(grpcFieldValidation)
  async completeProject(request: CompleteProjectCommand) {
    const result = await this.lifecycle.complete(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'getCustomers')
  async getCustomers({ filters }: { filters?: Parameters<ReadCustomers['findAll']>[0] }) {
    return this.reader.findAll(filters)
  }
}

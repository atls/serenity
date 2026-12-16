import { Inject }                    from '@nestjs/common'
import { Controller }                from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { ReadSpecialists }           from '@collaboration/application/specialist'
import { ChangeAccountTypeCommand }  from '@collaboration/application/specialist'
import { ManageSpecialists }         from '@collaboration/application/specialist'
import { UpdateSpecialistCommand }   from '@collaboration/application/specialist'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class SpecialistController {
  constructor(
    @Inject(ManageSpecialists) private readonly specialists: ManageSpecialists,
    @Inject(ReadSpecialists) private readonly reader: ReadSpecialists
  ) {}

  @GrpcMethod('CollaborationService', 'updateSpecialist')
  @UsePipes(grpcFieldValidation)
  async updateSpecialist(request: UpdateSpecialistCommand) {
    const result = await this.specialists.update(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'changeAccountType')
  @UsePipes(grpcFieldValidation)
  async changeAccountType(request: ChangeAccountTypeCommand) {
    const result = await this.specialists.changeAccountType(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'getSpecialists')
  async getSpecialists({
    filters,
    pager,
  }: {
    filters?: Parameters<ReadSpecialists['findAll']>[1]
    pager?: Parameters<ReadSpecialists['findAll']>[0]
  }) {
    return this.reader.findAll(pager, filters)
  }
}

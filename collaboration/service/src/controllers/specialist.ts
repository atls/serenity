import { Inject }                     from '@nestjs/common'
import { Controller }                 from '@nestjs/common'
import { UseFilters }                 from '@nestjs/common'
import { UsePipes }                   from '@nestjs/common'
import { GrpcMethod }                 from '@nestjs/microservices'

import { ReadSpecialists }            from '@collaboration/application'
import { ChangeAccountTypeCommand }   from '@collaboration/application'
import { ManageSpecialists }          from '@collaboration/application'
import { UpdateSpecialistCommand }    from '@collaboration/application'
import { InvalidCompanyError }        from '@collaboration/domain'
import { InvalidSpecialisationError } from '@collaboration/domain'
import { GrpcFieldValidationFilter }  from '@protos/common/grpc-validation'
import { grpcFieldValidation }        from '@protos/common/grpc-validation'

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
    try {
      return { result: await this.specialists.update(request) }
    } catch (error) {
      if (error instanceof InvalidSpecialisationError)
        return { errors: { [error.field]: error.message } }
      if (error instanceof InvalidCompanyError) return { errors: { formOfWork: error.message } }
      throw error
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

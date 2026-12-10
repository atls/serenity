import { Inject }                    from '@nestjs/common'
import { Controller }                from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { ChangeAccountTypeCommand }  from '@collaboration/application'
import { SpecialistService }         from '@collaboration/application'
import { UpdateSpecialistCommand }   from '@collaboration/application'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class SpecialistController {
  constructor(@Inject(SpecialistService) private readonly specialistService: SpecialistService) {}

  @GrpcMethod('CollaborationService', 'updateSpecialist')
  @UsePipes(grpcFieldValidation)
  async updateSpecialist(request: UpdateSpecialistCommand) {
    const result = await this.specialistService.update(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'changeAccountType')
  @UsePipes(grpcFieldValidation)
  async changeAccountType(request: ChangeAccountTypeCommand) {
    const result = await this.specialistService.changeAccountType(request)

    return {
      result,
    }
  }
}

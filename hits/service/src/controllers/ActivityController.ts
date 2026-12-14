import { Controller }                from '@nestjs/common'
import { Inject }                    from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { TrackActivityService }      from '@hits/commands'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class ActivityController {
  constructor(
    @Inject(TrackActivityService) private readonly activityService: TrackActivityService
  ) {}

  @GrpcMethod('HitsService', 'trackActivity')
  @UsePipes(grpcFieldValidation)
  async trackActivity({ id }: { id: string }) {
    const result = await this.activityService.track(id)

    return {
      result,
    }
  }
}

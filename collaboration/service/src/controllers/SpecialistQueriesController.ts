import { Inject }                   from '@nestjs/common'
import { Controller }               from '@nestjs/common'
import { GrpcMethod }               from '@nestjs/microservices'

import { SpecialistQueriesService } from '@collaboration/application'

@Controller()
export class SpecialistQueriesController {
  constructor(
    @Inject(SpecialistQueriesService) private readonly specialistService: SpecialistQueriesService
  ) {}

  @GrpcMethod('CollaborationService', 'getSpecialists')
  getSpecialists({ filters, pager }) {
    return this.specialistService.findAll(pager, filters)
  }
}

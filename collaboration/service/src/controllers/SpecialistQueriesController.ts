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
  async getSpecialists({
    filters,
    pager,
  }: {
    filters?: Parameters<SpecialistQueriesService['findAll']>[1]
    pager?: Parameters<SpecialistQueriesService['findAll']>[0]
  }) {
    return this.specialistService.findAll(pager, filters)
  }
}

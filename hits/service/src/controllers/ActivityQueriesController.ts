import { Controller }      from '@nestjs/common'
import { Inject }          from '@nestjs/common'
import { GrpcMethod }      from '@nestjs/microservices'

import { ActivityService } from '@hits/queries'

@Controller()
export class ActivityQueriesController {
  constructor(@Inject(ActivityService) private readonly activityService: ActivityService) {}

  @GrpcMethod('HitsService', 'getActivities')
  async getActivities({ filters }: { filters?: { id?: Array<string> } }) {
    return this.activityService.findAll(filters)
  }
}

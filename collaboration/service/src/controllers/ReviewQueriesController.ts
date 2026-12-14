import { Inject }               from '@nestjs/common'
import { Controller }           from '@nestjs/common'
import { GrpcMethod }           from '@nestjs/microservices'

import { ReviewQueriesService } from '@collaboration/application'

@Controller()
export class ReviewQueriesController {
  constructor(@Inject(ReviewQueriesService) private readonly reviewService: ReviewQueriesService) {}

  @GrpcMethod('CollaborationService', 'getReviews')
  async getReviews({
    filters,
    pager,
  }: {
    filters?: Parameters<ReviewQueriesService['findAll']>[1]
    pager?: Parameters<ReviewQueriesService['findAll']>[0]
  }) {
    return this.reviewService.findAll(pager, filters)
  }
}

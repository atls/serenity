import { Inject }      from '@nestjs/common'
import { Controller }  from '@nestjs/common'
import { GrpcMethod }  from '@nestjs/microservices'

import { ReadReviews } from '@collaboration/application/review'

@Controller()
export class ReviewController {
  constructor(@Inject(ReadReviews) private readonly reviews: ReadReviews) {}

  @GrpcMethod('CollaborationService', 'getReviews')
  async getReviews({
    filters,
    pager,
  }: {
    filters?: Parameters<ReadReviews['findAll']>[1]
    pager?: Parameters<ReadReviews['findAll']>[0]
  }) {
    return this.reviews.findAll(pager, filters)
  }
}

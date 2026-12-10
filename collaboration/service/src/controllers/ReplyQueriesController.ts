import { Inject }              from '@nestjs/common'
import { Controller }          from '@nestjs/common'
import { GrpcMethod }          from '@nestjs/microservices'

import { ReplyQueriesService } from '@collaboration/application'

@Controller()
export class ReplyQueriesController {
  constructor(@Inject(ReplyQueriesService) private readonly replyService: ReplyQueriesService) {}

  @GrpcMethod('CollaborationService', 'getReplies')
  async getReplies({
    filters,
    pager,
  }: {
    filters?: Parameters<ReplyQueriesService['findAll']>[1]
    pager?: Parameters<ReplyQueriesService['findAll']>[0]
  }) {
    return this.replyService.findAll(pager, filters)
  }
}

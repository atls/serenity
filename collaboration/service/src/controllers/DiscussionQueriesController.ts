import { Inject }                   from '@nestjs/common'
import { Controller }               from '@nestjs/common'
import { GrpcMethod }               from '@nestjs/microservices'

import { DiscussionQueriesService } from '@collaboration/application'

@Controller()
export class DiscussionQueriesController {
  constructor(
    @Inject(DiscussionQueriesService) private readonly discussionService: DiscussionQueriesService
  ) {}

  @GrpcMethod('CollaborationService', 'getDiscussions')
  async getDiscussions({
    filters,
    pager,
  }: {
    filters?: Parameters<DiscussionQueriesService['findAll']>[1]
    pager?: Parameters<DiscussionQueriesService['findAll']>[0]
  }) {
    return this.discussionService.findAll(pager, filters)
  }

  @GrpcMethod('CollaborationService', 'getChatDiscussions')
  async getChatDiscussions({
    filters,
    pager,
  }: {
    filters?: Parameters<DiscussionQueriesService['findAll']>[1]
    pager?: Parameters<DiscussionQueriesService['findAll']>[0]
  }) {
    return this.discussionService.findChatAll(pager, filters)
  }
}

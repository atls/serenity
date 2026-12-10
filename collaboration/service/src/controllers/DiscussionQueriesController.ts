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
  getDiscussions({ filters, pager }) {
    return this.discussionService.findAll(pager, filters)
  }

  @GrpcMethod('CollaborationService', 'getChatDiscussions')
  getChatDiscussions({ filters, pager }) {
    return this.discussionService.findChatAll(pager, filters)
  }
}

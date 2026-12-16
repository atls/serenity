import type { Metadata }            from '@grpc/grpc-js'

import { Inject }                   from '@nestjs/common'
import { Controller }               from '@nestjs/common'
import { GrpcMethod }               from '@nestjs/microservices'

import { DiscussionQueriesService } from '@collaboration/application'

import { participant }              from './participant.js'

@Controller()
export class DiscussionQueriesController {
  constructor(
    @Inject(DiscussionQueriesService) private readonly discussionService: DiscussionQueriesService
  ) {}

  @GrpcMethod('CollaborationService', 'getDiscussions')
  async getDiscussions(
    {
      filters,
      pager,
    }: {
      filters?: Parameters<DiscussionQueriesService['findAll']>[1]
      pager?: Parameters<DiscussionQueriesService['findAll']>[0]
    },
    metadata: Metadata
  ) {
    return this.discussionService.findAll(pager, filters, participant(metadata))
  }

  @GrpcMethod('CollaborationService', 'getChatDiscussions')
  async getChatDiscussions(
    {
      filters,
      pager,
    }: {
      filters?: Parameters<DiscussionQueriesService['findAll']>[1]
      pager?: Parameters<DiscussionQueriesService['findAll']>[0]
    },
    metadata: Metadata
  ) {
    return this.discussionService.findChatAll(pager, filters, participant(metadata))
  }
}

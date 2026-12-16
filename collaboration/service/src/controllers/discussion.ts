import type { Metadata }               from '@grpc/grpc-js'

import { Inject }                      from '@nestjs/common'
import { Controller }                  from '@nestjs/common'
import { UseFilters }                  from '@nestjs/common'
import { UsePipes }                    from '@nestjs/common'
import { GrpcMethod }                  from '@nestjs/microservices'

import { ReadDiscussions }             from '@collaboration/application/discussion'
import { AddDiscussionMessageCommand } from '@collaboration/application/discussion'
import { DirectMessages }              from '@collaboration/application/discussion'
import { GrpcFieldValidationFilter }   from '@protos/common/grpc-validation'
import { grpcFieldValidation }         from '@protos/common/grpc-validation'

import { participant }                 from './participant.js'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class DiscussionController {
  constructor(
    @Inject(DirectMessages) private readonly discussions: DirectMessages,
    @Inject(ReadDiscussions) private readonly reader: ReadDiscussions
  ) {}

  @GrpcMethod('CollaborationService', 'addDiscussionMessage')
  @UsePipes(grpcFieldValidation)
  async addDiscussionMessage(request: AddDiscussionMessageCommand) {
    const result = await this.discussions.addMessage(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'getDiscussions')
  async getDiscussions(
    {
      filters,
      pager,
    }: {
      filters?: Parameters<ReadDiscussions['findAll']>[1]
      pager?: Parameters<ReadDiscussions['findAll']>[0]
    },
    metadata: Metadata
  ) {
    return this.reader.findAll(pager, filters, participant(metadata))
  }

  @GrpcMethod('CollaborationService', 'getChatDiscussions')
  async getChatDiscussions(
    {
      filters,
      pager,
    }: {
      filters?: Parameters<ReadDiscussions['findAll']>[1]
      pager?: Parameters<ReadDiscussions['findAll']>[0]
    },
    metadata: Metadata
  ) {
    return this.reader.findChatAll(pager, filters, participant(metadata))
  }
}

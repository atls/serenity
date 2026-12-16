import type { Metadata }             from '@grpc/grpc-js'

import { Inject }                    from '@nestjs/common'
import { Controller }                from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { ReadReplies }               from '@collaboration/application'
import { AddReplyMessageCommand }    from '@collaboration/application'
import { ChangeReplyStatusCommand }  from '@collaboration/application'
import { SubmitReply }               from '@collaboration/application'
import { SubmitReplyCommand }        from '@collaboration/application'
import { SelectionResponse }         from '@collaboration/application'
import { ReplySelection }            from '@collaboration/application'
import { ReplyMessages }             from '@collaboration/application'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

import { participant }               from './participant.js'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class ReplyController {
  constructor(
    @Inject(SubmitReply) private readonly submission: SubmitReply,
    @Inject(ReplyMessages) private readonly messages: ReplyMessages,
    @Inject(ReplySelection) private readonly selection: ReplySelection,
    @Inject(ReadReplies) private readonly reader: ReadReplies
  ) {}

  @GrpcMethod('CollaborationService', 'addProjectReply')
  @UsePipes(grpcFieldValidation)
  async addProjectReply(request: SubmitReplyCommand) {
    const result = await this.submission.submit(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'rejectProjectReply')
  @UsePipes(grpcFieldValidation)
  async rejectProjectReply(request: SelectionResponse) {
    const result = await this.selection.reject(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'confirmProjectReply')
  @UsePipes(grpcFieldValidation)
  async confirmProjectReply(request: SelectionResponse) {
    const result = await this.selection.confirm(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'addReplyMessage')
  @UsePipes(grpcFieldValidation)
  async addReplyMessage(request: AddReplyMessageCommand) {
    const result = await this.messages.addMessage(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'changeReplyStatus')
  @UsePipes(grpcFieldValidation)
  async changeReplyStatus(request: ChangeReplyStatusCommand) {
    const result = await this.selection.changeStatus(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'getReplies')
  async getReplies(
    {
      filters,
      pager,
    }: {
      filters?: Parameters<ReadReplies['findAll']>[1]
      pager?: Parameters<ReadReplies['findAll']>[0]
    },
    metadata: Metadata
  ) {
    return this.reader.findAll(pager, filters, participant(metadata))
  }
}

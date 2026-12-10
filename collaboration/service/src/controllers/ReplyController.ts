import { Inject }                    from '@nestjs/common'
import { Controller }                from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { AddReplyMessageCommand }    from '@collaboration/application'
import { ChangeReplyStatusCommand }  from '@collaboration/application'
import { ReplyService }              from '@collaboration/application'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class ReplyController {
  constructor(@Inject(ReplyService) private readonly replyService: ReplyService) {}

  @GrpcMethod('CollaborationService', 'addReplyMessage')
  @UsePipes(grpcFieldValidation)
  async addReplyMessage(request: AddReplyMessageCommand) {
    const result = await this.replyService.addMessage(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'changeReplyStatus')
  @UsePipes(grpcFieldValidation)
  async changeReplyStatus(request: ChangeReplyStatusCommand) {
    const result = await this.replyService.changeStatus(request)

    return {
      result,
    }
  }
}

import { Inject }                      from '@nestjs/common'
import { Controller }                  from '@nestjs/common'
import { UseFilters }                  from '@nestjs/common'
import { UsePipes }                    from '@nestjs/common'
import { GrpcMethod }                  from '@nestjs/microservices'

import { AddDiscussionMessageCommand } from '@collaboration/application'
import { DiscussionService }           from '@collaboration/application'
import { GrpcFieldValidationFilter }   from '@protos/common/grpc-validation'
import { grpcFieldValidation }         from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class DiscussionController {
  constructor(@Inject(DiscussionService) private readonly discussionService: DiscussionService) {}

  @GrpcMethod('CollaborationService', 'addDiscussionMessage')
  @UsePipes(grpcFieldValidation)
  async addDiscussionMessage(request: AddDiscussionMessageCommand) {
    const result = await this.discussionService.addMessage(request)

    return {
      result,
    }
  }
}

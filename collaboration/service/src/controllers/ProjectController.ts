import { Inject }                     from '@nestjs/common'
import { Controller }                 from '@nestjs/common'
import { UseFilters }                 from '@nestjs/common'
import { UsePipes }                   from '@nestjs/common'
import { GrpcMethod }                 from '@nestjs/microservices'

import { AddProjectReplyCommand }     from '@collaboration/application'
import { ChooseSpecialistCommand }    from '@collaboration/application'
import { ConfirmProjectReplyCommand } from '@collaboration/application'
import { ProjectService }             from '@collaboration/application'
import { RejectProjectReplyCommand }  from '@collaboration/application'
import { ReplyQueriesService }        from '@collaboration/application'
import { UpdateProjectCommand }       from '@collaboration/application'
import { GrpcFieldValidationFilter }  from '@protos/common/grpc-validation'
import { grpcFieldValidation }        from '@protos/common/grpc-validation'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class ProjectController {
  constructor(
    @Inject(ProjectService) private readonly projectService: ProjectService,
    @Inject(ReplyQueriesService) private readonly replyService: ReplyQueriesService
  ) {}

  @GrpcMethod('CollaborationService', 'updateProject')
  @UsePipes(grpcFieldValidation)
  async updateProject(request: UpdateProjectCommand) {
    const result = await this.projectService.update(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'addProjectReply')
  @UsePipes(grpcFieldValidation)
  async addProjectReply(request: AddProjectReplyCommand) {
    const reply = await this.projectService.addReply(request)
    if (!reply) return { errors: { projectId: 'Unavailable' } }
    const result = await this.replyService.findOne(reply.id)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'rejectProjectReply')
  @UsePipes(grpcFieldValidation)
  async rejectProjectReply(request: RejectProjectReplyCommand) {
    const result = await this.projectService.rejectReply(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'confirmProjectReply')
  @UsePipes(grpcFieldValidation)
  async confirmProjectReply(request: ConfirmProjectReplyCommand) {
    const result = await this.projectService.confirmReply(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'chooseSpecialist')
  @UsePipes(grpcFieldValidation)
  async chooseSpecialist(request: ChooseSpecialistCommand) {
    const result = await this.projectService.chooseSpecialist(request)

    return {
      result,
    }
  }
}

import type { Metadata }              from '@grpc/grpc-js'

import { Inject }                     from '@nestjs/common'
import { Controller }                 from '@nestjs/common'
import { UseFilters }                 from '@nestjs/common'
import { UsePipes }                   from '@nestjs/common'
import { GrpcMethod }                 from '@nestjs/microservices'

import { ReadProjects }               from '@collaboration/application'
import { AddProjectReplyCommand }     from '@collaboration/application'
import { ChooseSpecialistCommand }    from '@collaboration/application'
import { ConfirmProjectReplyCommand } from '@collaboration/application'
import { ManageProjects }             from '@collaboration/application'
import { RejectProjectReplyCommand }  from '@collaboration/application'
import { UpdateProjectCommand }       from '@collaboration/application'
import { GrpcFieldValidationFilter }  from '@protos/common/grpc-validation'
import { grpcFieldValidation }        from '@protos/common/grpc-validation'

import { participant }                from './participant.js'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class ProjectController {
  constructor(
    @Inject(ManageProjects) private readonly projects: ManageProjects,
    @Inject(ReadProjects) private readonly reader: ReadProjects
  ) {}

  @GrpcMethod('CollaborationService', 'updateProject')
  @UsePipes(grpcFieldValidation)
  async updateProject(request: UpdateProjectCommand) {
    const result = await this.projects.update(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'addProjectReply')
  @UsePipes(grpcFieldValidation)
  async addProjectReply(request: AddProjectReplyCommand) {
    const result = await this.projects.addReply(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'rejectProjectReply')
  @UsePipes(grpcFieldValidation)
  async rejectProjectReply(request: RejectProjectReplyCommand) {
    const result = await this.projects.rejectReply(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'confirmProjectReply')
  @UsePipes(grpcFieldValidation)
  async confirmProjectReply(request: ConfirmProjectReplyCommand) {
    const result = await this.projects.confirmReply(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'chooseSpecialist')
  @UsePipes(grpcFieldValidation)
  async chooseSpecialist(request: ChooseSpecialistCommand) {
    const result = await this.projects.chooseSpecialist(request)

    return {
      result,
    }
  }

  @GrpcMethod('CollaborationService', 'getProjects')
  async getProjects(
    {
      filters,
      pager,
    }: {
      filters?: Parameters<ReadProjects['findAll']>[1]
      pager?: Parameters<ReadProjects['findAll']>[0]
    },
    metadata: Metadata
  ) {
    return this.reader.findAll(pager, filters, participant(metadata))
  }
}

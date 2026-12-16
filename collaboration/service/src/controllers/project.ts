import type { Metadata }             from '@grpc/grpc-js'

import { Inject }                    from '@nestjs/common'
import { Controller }                from '@nestjs/common'
import { UseFilters }                from '@nestjs/common'
import { UsePipes }                  from '@nestjs/common'
import { GrpcMethod }                from '@nestjs/microservices'

import { ReadProjects }              from '@collaboration/application'
import { ChooseSpecialistCommand }   from '@collaboration/application'
import { ManageProjects }            from '@collaboration/application'
import { EditProjects }              from '@collaboration/application'
import { UnknownCategoryError }      from '@collaboration/application'
import { GrpcFieldValidationFilter } from '@protos/common/grpc-validation'
import { grpcFieldValidation }       from '@protos/common/grpc-validation'

import { InvalidDetailsFilter }      from '../filters/invalid-details.js'
import { CreateProject }             from '../requests/create-project.js'
import { UpdateProject }             from '../requests/update-project.js'
import { participant }               from './participant.js'

@Controller()
@UseFilters(GrpcFieldValidationFilter)
export class ProjectController {
  constructor(
    @Inject(EditProjects) private readonly editor: EditProjects,
    @Inject(ManageProjects) private readonly projects: ManageProjects,
    @Inject(ReadProjects) private readonly reader: ReadProjects
  ) {}

  @GrpcMethod('CollaborationService', 'createProject')
  @UseFilters(InvalidDetailsFilter)
  @UsePipes(grpcFieldValidation)
  async createProject(request: CreateProject) {
    try {
      return { result: await this.editor.create(request) }
    } catch (error) {
      if (error instanceof UnknownCategoryError)
        return { errors: { category: 'Choose a valid category' } }
      throw error
    }
  }

  @GrpcMethod('CollaborationService', 'updateProject')
  @UseFilters(InvalidDetailsFilter)
  @UsePipes(grpcFieldValidation)
  async updateProject(request: UpdateProject) {
    return { result: await this.editor.update(request) }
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

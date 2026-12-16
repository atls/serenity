import type { Metadata }         from '@grpc/grpc-js'

import { Inject }                from '@nestjs/common'
import { Controller }            from '@nestjs/common'
import { GrpcMethod }            from '@nestjs/microservices'

import { ProjectQueriesService } from '@collaboration/application'

import { participant }           from './participant.js'

@Controller()
export class ProjectQueriesController {
  constructor(
    @Inject(ProjectQueriesService) private readonly projectService: ProjectQueriesService
  ) {}

  @GrpcMethod('CollaborationService', 'getProjects')
  async getProjects(
    {
      filters,
      pager,
    }: {
      filters?: Parameters<ProjectQueriesService['findAll']>[1]
      pager?: Parameters<ProjectQueriesService['findAll']>[0]
    },
    metadata: Metadata
  ) {
    return this.projectService.findAll(pager, filters, participant(metadata))
  }
}

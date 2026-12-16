import { Controller }                from '@nestjs/common'
import { Inject }                    from '@nestjs/common'
import { EventPattern }              from '@nestjs/microservices'

import { ProjectCreated }            from '@collaboration/domain'
import { ProjectCompleted }          from '@collaboration/domain'
import { ProjectUpdated }            from '@collaboration/domain'
import { ProjectPublished }          from '@collaboration/domain'
import { ProjectReplyConfirmed }     from '@collaboration/domain'
import { ProjectReplyRejected }      from '@collaboration/domain'
import { ProjectSpecialistSelected } from '@collaboration/domain'

import { ProjectDataService }        from '../services/project-data.service.js'

@Controller()
export class ProjectHandler {
  constructor(@Inject(ProjectDataService) private readonly projects: ProjectDataService) {}

  @EventPattern([
    ProjectCreated.NAME,
    ProjectPublished.NAME,
    ProjectUpdated.NAME,
    ProjectSpecialistSelected.NAME,
    ProjectReplyConfirmed.NAME,
    ProjectReplyRejected.NAME,
    ProjectCompleted.NAME,
  ])
  async handle({ projectId }: { projectId: string }) {
    await this.projects.handle(projectId)
  }
}

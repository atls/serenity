import { Controller }                from '@nestjs/common'
import { Inject }                    from '@nestjs/common'
import { EventPattern }              from '@nestjs/microservices'

import { ProjectCreated }            from '@collaboration/domain'
import { ProjectCompleted }          from '@collaboration/domain'
import { ProjectUpdated }            from '@collaboration/domain'
import { ProjectSpecialistSelected } from '@collaboration/domain'
import { ProjectPublished }          from '@collaboration/domain'
import { ProjectReplyConfirmed }     from '@collaboration/domain'
import { ProjectReplyRejected }      from '@collaboration/domain'

import { ProjectIndex }              from '../indexing/projects.js'

@Controller()
export class ProjectHandler {
  constructor(@Inject(ProjectIndex) private readonly projects: ProjectIndex) {}

  @EventPattern([
    ProjectCreated.NAME,
    ProjectPublished.NAME,
    ProjectSpecialistSelected.NAME,
    ProjectUpdated.NAME,
    ProjectReplyConfirmed.NAME,
    ProjectReplyRejected.NAME,
    ProjectCompleted.NAME,
  ])
  async handle({ projectId }: { projectId: string }) {
    await this.projects.handle(projectId)
  }
}

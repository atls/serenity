import { Inject }            from '@nestjs/common'

import { ReplyCreated }      from '@collaboration/domain'
import { ProjectRepository } from '@collaboration/persistence'

export class ProjectReplyCountHandler {
  constructor(@Inject(ProjectRepository) private readonly projectRepository: ProjectRepository) {}

  async handle(event: ReplyCreated): Promise<void> {
    await this.projectRepository.change(event.projectId, async (project) => {
      project.incrementReplyCount()
    })
  }
}

import { Inject }                  from '@nestjs/common'

import { ReplyCreated }            from '@collaboration/domain'
import { ProjectEntityRepository } from '@collaboration/persistence'

export class ProjectReplyCountHandler {
  constructor(
    @Inject(ProjectEntityRepository) private readonly projectRepository: ProjectEntityRepository
  ) {}

  async handle(event: ReplyCreated): Promise<void> {
    await this.projectRepository.change(event.projectId, async (project) => {
      project.incrementReplyCount()
    })
  }
}

import { Inject }               from '@nestjs/common'

import { ReviewCreated }        from '@collaboration/domain'
import { SpecialistRepository } from '@collaboration/persistence'

export class SpecialistReviewCreatedHandler {
  constructor(
    @Inject(SpecialistRepository)
    private readonly specialistRepository: SpecialistRepository
  ) {}

  async handle(event: ReviewCreated): Promise<void> {
    const specialist = await this.specialistRepository.getById(event.specialistId)

    specialist.incrementReviewCount()
    specialist.incrementCompletedProjects()

    await this.specialistRepository.save(specialist)
  }
}

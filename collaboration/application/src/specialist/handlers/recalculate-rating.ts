import { Inject }               from '@nestjs/common'

import { ReviewCreated }        from '@collaboration/domain'
import { SpecialistRepository } from '@collaboration/persistence'

import { ReadReviews }          from '../../review/read.js'

export class RecalculateRatingHandler {
  constructor(
    @Inject(ReadReviews) private readonly reviews: ReadReviews,
    @Inject(SpecialistRepository)
    private readonly specialistRepository: SpecialistRepository
  ) {}

  async handle(event: ReviewCreated): Promise<void> {
    const { rows: reviews } = await this.reviews.findAll(null, {
      specialistId: [event.specialistId],
    })

    const total = reviews.reduce((result, review) => result + review.rating, 0)
    const count = reviews.length

    const rating = Math.round(total / count)

    const specialist = await this.specialistRepository.getById(event.specialistId)

    specialist.updateRating(rating)

    await this.specialistRepository.save(specialist)
  }
}

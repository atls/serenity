import type { Account }            from './Account.js'
import type { AccountType }        from './AccountType.js'
import type { Company }            from './company.js'
import type { PrivatePerson }      from './PrivatePerson.js'
import type { Specialisation }     from './Specialisation.js'

import { SpecialistRatingUpdated } from '../events/index.js'
import { SpecialistUpdated }       from '../events/index.js'
import { AggregateRoot }           from './AggregateRoot.js'

export class Specialist extends AggregateRoot {
  interaction: Company | PrivatePerson

  specialisation: Specialisation

  description?: string

  rating: number = 0

  reviewCount: number

  completedProjects: number

  account: Account

  update(
    interaction: Company | PrivatePerson,
    specialisation: Specialisation,
    description?: string
  ) {
    this.when(new SpecialistUpdated(this.id, interaction, specialisation, description))
  }

  updateRating(rating: number) {
    this.when(new SpecialistRatingUpdated(this.id, rating))
  }

  incrementReviewCount() {
    this.reviewCount += 1
  }

  incrementCompletedProjects() {
    this.completedProjects += 1
  }

  changeAccountType(type: AccountType) {
    this.account.changeType(type)
  }

  protected whenSpecialistUpdated(event: SpecialistUpdated): void {
    this.specialisation = event.specialisation
    this.interaction = event.interaction
    this.description = event.description
  }

  protected whenSpecialistRatingUpdated(event: SpecialistRatingUpdated): void {
    this.rating = event.rating
  }
}

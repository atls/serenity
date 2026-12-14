import type { Account }                 from './Account.js'
import type { AccountType }             from './AccountType.js'

import { SpecialistRatingUpdated }      from '../events/index.js'
import { SpecialistUpdated }            from '../events/index.js'
import { AggregateRoot }                from './AggregateRoot.js'
/* eslint-disable no-underscore-dangle */
import type { AggregateRootProperties } from './AggregateRoot.js'
import type { Specialisation }          from './Specialisation.js'

import { Company }                      from './Company.js'
import { FormOfWork }                   from './FormOfWork.js'
import { PrivatePerson }                from './PrivatePerson.js'

export interface SpecialistProperties extends AggregateRootProperties {
  interaction: Company | PrivatePerson

  specialisation: Specialisation

  description?: string

  rating: number

  reviewCount: number

  completedProjects: number

  account: Account
}

export class Specialist extends AggregateRoot implements SpecialistProperties {
  interaction: Company | PrivatePerson

  specialisation: Specialisation

  description?: string

  rating: number = 0

  reviewCount: number

  completedProjects: number

  account: Account

  set _interaction(interaction: {
    formOfWork: FormOfWork
    name?: string
    numberOfEmployees?: string
  }) {
    if (
      interaction.formOfWork === FormOfWork.company &&
      typeof interaction.name === 'string' &&
      typeof interaction.numberOfEmployees === 'string'
    ) {
      this.interaction = new Company(interaction.name, interaction.numberOfEmployees)
    } else {
      this.interaction = new PrivatePerson()
    }
  }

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

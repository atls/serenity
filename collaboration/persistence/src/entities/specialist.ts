import { EntitySchema }   from '@mikro-orm/core'

import { Account }        from './Account.js'
import { Interaction }    from './Interaction.js'
import { Specialisation } from './Specialisation.js'

export class Specialist {
  id!: string

  version = 0

  description!: string | null

  createdAt = new Date()

  updatedAt = new Date()

  rating = 0

  reviewCount = 0

  completedProjects = 0

  specialisation = new Specialisation()

  interaction = new Interaction()

  account = new Account()
}

export const specialistSchema = new EntitySchema<Specialist>({
  class: Specialist,
  tableName: 'specialist',
  properties: {
    id: { type: 'uuid', primary: true },
    version: { type: 'integer', default: 0 },
    description: { type: 'string', columnType: 'character varying', nullable: true },
    createdAt: {
      type: 'datetime',
      columnType: 'timestamp',
      fieldName: 'createdAt',
      defaultRaw: 'now()',
    },
    updatedAt: {
      type: 'datetime',
      columnType: 'timestamp',
      fieldName: 'updatedAt',
      onUpdate: () => new Date(),
      defaultRaw: 'now()',
    },
    rating: { type: 'integer', default: 0 },
    reviewCount: { type: 'integer', fieldName: 'reviewCount', default: 0 },
    completedProjects: { type: 'integer', fieldName: 'completedProjects', default: 0 },
    specialisation: { kind: 'embedded', entity: () => Specialisation, prefix: false },
    interaction: { kind: 'embedded', entity: () => Interaction, prefix: false },
    account: { kind: 'embedded', entity: () => Account, prefix: false },
  },
})

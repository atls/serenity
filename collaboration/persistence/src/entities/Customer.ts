import { EntitySchema } from '@mikro-orm/core'

export class Customer {
  id!: string

  version = 0

  createdAt = new Date()

  updatedAt = new Date()

  openProjects = 0

  completedProjects = 0
}

export const customerSchema = new EntitySchema<Customer>({
  class: Customer,
  tableName: 'customer',
  properties: {
    id: { type: 'uuid', primary: true },
    version: { type: 'integer', default: 0 },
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
      defaultRaw: 'now()',
      onUpdate: () => new Date(),
    },
    openProjects: { type: 'integer', fieldName: 'openProjects', default: 0 },
    completedProjects: { type: 'integer', fieldName: 'completedProjects', default: 0 },
  },
})

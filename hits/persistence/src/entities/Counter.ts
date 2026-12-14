import { EntitySchema } from '@mikro-orm/core'

export class Counter {
  id!: string

  version!: number

  value!: number

  createdAt!: Date

  updatedAt!: Date
}

export const counterSchema = new EntitySchema<Counter>({
  class: Counter,
  tableName: 'counter',
  properties: {
    id: { type: 'string', columnType: 'character varying', primary: true },
    version: { type: 'integer', default: 0 },
    value: { type: 'integer', default: 0 },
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
    },
  },
})

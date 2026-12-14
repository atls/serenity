import { EntitySchema } from '@mikro-orm/core'

export class Sending {
  id!: string

  email!: string

  template!: string

  payload!: Record<string, unknown> | null

  createdAt = new Date()

  updatedAt = new Date()
}

export const sendingSchema = new EntitySchema<Sending>({
  class: Sending,
  tableName: 'sending',
  properties: {
    id: { type: 'uuid', primary: true, defaultRaw: 'gen_random_uuid()' },
    email: { type: 'string', columnType: 'character varying' },
    template: { type: 'string', columnType: 'character varying' },
    payload: { type: 'json', columnType: 'jsonb' },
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
  },
})

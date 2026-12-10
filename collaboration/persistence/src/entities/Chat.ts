import { EntitySchema } from '@mikro-orm/core'

export class Chat {
  id!: string

  version = 0

  customerId!: string

  specialistId!: string

  discussionId!: string

  createdAt = new Date()

  updatedAt = new Date()
}

export const chatSchema = new EntitySchema<Chat>({
  class: Chat,
  tableName: 'chat',
  uniques: [{ name: 'IDX_c4a38c3ae146ecc147b34cdd58', properties: ['customerId', 'specialistId'] }],
  properties: {
    id: { type: 'uuid', primary: true },
    version: { type: 'integer', default: 0 },
    customerId: { type: 'string', columnType: 'character varying', fieldName: 'customerId' },
    specialistId: { type: 'string', columnType: 'character varying', fieldName: 'specialistId' },
    discussionId: { type: 'string', columnType: 'character varying', fieldName: 'discussionId' },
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

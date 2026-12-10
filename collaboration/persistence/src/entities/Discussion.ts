import { EntitySchema } from '@mikro-orm/core'
import { Collection }   from '@mikro-orm/core'

import { Message }      from './Message.js'
import { Reply }        from './Reply.js'

export class Discussion {
  id!: string

  version = 0

  specialistId!: string

  customerId!: string

  createdAt = new Date()

  updatedAt = new Date()

  messages = new Collection<Message>(this)

  reply?: Reply
}

export const discussionSchema = new EntitySchema<Discussion>({
  class: Discussion,
  tableName: 'discussion',
  properties: {
    id: { type: 'uuid', primary: true },
    version: { type: 'integer', default: 0 },
    specialistId: { type: 'string', columnType: 'character varying', fieldName: 'specialistId' },
    customerId: { type: 'string', columnType: 'character varying', fieldName: 'customerId' },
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
    messages: { kind: '1:m', entity: () => Message, mappedBy: 'discussion' },
    reply: { kind: '1:1', entity: () => Reply, mappedBy: 'discussion', nullable: true },
  },
})

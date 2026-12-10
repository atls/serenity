import { EntitySchema } from '@mikro-orm/core'

import { Discussion }   from './Discussion.js'

export class Message {
  id!: string

  version = 0

  authorId!: string

  content!: string

  createdAt = new Date()

  updatedAt = new Date()

  discussion!: Discussion | null

  get discussionId() {
    return this.discussion?.id
  }

  sendDate!: Date | null

  read = false
}

export const messageSchema = new EntitySchema<Message>({
  class: Message,
  tableName: 'message',
  properties: {
    discussionId: { type: 'string', persist: false, getter: true },
    id: { type: 'uuid', primary: true },
    version: { type: 'integer', default: 0 },
    authorId: { type: 'string', columnType: 'character varying', fieldName: 'authorId' },
    content: { type: 'text' },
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
    discussion: {
      kind: 'm:1',
      entity: () => Discussion,
      fieldName: 'discussionId',
      nullable: true,
    },
    sendDate: { type: 'datetime', columnType: 'timestamp', fieldName: 'sendDate', nullable: true },
    read: { type: 'boolean', default: false },
  },
})

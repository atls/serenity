import { EntitySchema } from '@mikro-orm/core'

import { ReplyStatus }  from '@collaboration/domain'

import { Discussion }   from './Discussion.js'

export class Reply {
  id!: string

  version = 0

  projectId!: string

  specialistId!: string

  createdAt = new Date()

  updatedAt = new Date()

  discussion!: Discussion

  get discussionId() {
    return this.discussion?.id
  }

  status: ReplyStatus = ReplyStatus.new
}

export const replySchema = new EntitySchema<Reply>({
  class: Reply,
  tableName: 'reply',
  uniques: [{ name: 'IDX_39a03911c3037819e2db3919fc', properties: ['projectId', 'specialistId'] }],
  properties: {
    discussionId: { type: 'string', persist: false, getter: true },
    id: { type: 'uuid', primary: true },
    version: { type: 'integer', default: 0 },
    projectId: { type: 'string', columnType: 'character varying', fieldName: 'projectId' },
    specialistId: { type: 'string', columnType: 'character varying', fieldName: 'specialistId' },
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
    discussion: { kind: '1:1', entity: () => Discussion, fieldName: 'discussionId', owner: true },
    status: { type: 'string', columnType: 'reply_status_enum', default: ReplyStatus.new },
  },
})

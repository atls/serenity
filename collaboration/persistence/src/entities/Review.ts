import { EntitySchema } from '@mikro-orm/core'

export class Review {
  id!: string

  version = 0

  projectId!: string

  replyId!: string

  customerId!: string

  specialistId!: string

  rating!: number

  comment!: string

  createdAt = new Date()

  updatedAt = new Date()
}

export const reviewSchema = new EntitySchema<Review>({
  class: Review,
  tableName: 'review',
  properties: {
    id: { type: 'uuid', primary: true },
    version: { type: 'integer', default: 0 },
    projectId: { type: 'string', columnType: 'character varying', fieldName: 'projectId' },
    replyId: { type: 'string', columnType: 'character varying', fieldName: 'replyId' },
    customerId: { type: 'string', columnType: 'character varying', fieldName: 'customerId' },
    specialistId: { type: 'string', columnType: 'character varying', fieldName: 'specialistId' },
    rating: { type: 'integer' },
    comment: { type: 'string', columnType: 'character varying' },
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

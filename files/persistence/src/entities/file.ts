import { EntitySchema } from '@mikro-orm/core'

export class File {
  id!: string

  name!: string

  version = 0

  type!: string

  url!: string

  createdAt = new Date()

  updatedAt = new Date()
}

export const fileSchema = new EntitySchema<File>({
  class: File,
  tableName: 'file',
  properties: {
    id: { type: 'uuid', primary: true },
    name: { type: 'string', columnType: 'character varying' },
    type: { type: 'string', columnType: 'character varying' },
    url: { type: 'string', columnType: 'character varying' },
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
  },
})

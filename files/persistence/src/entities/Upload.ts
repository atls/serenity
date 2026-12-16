import type { UploadField } from '@files/domain'

import { EntitySchema }     from '@mikro-orm/core'

export class Upload {
  id!: string

  ownerId!: string | null

  name!: string

  version = 0

  type!: string

  url!: string

  fields!: Array<UploadField>

  createdAt = new Date()

  updatedAt = new Date()
}

export const uploadSchema = new EntitySchema<Upload>({
  class: Upload,
  tableName: 'upload',
  properties: {
    id: { type: 'uuid', primary: true },
    ownerId: { type: 'uuid', fieldName: 'ownerId', nullable: true },
    name: { type: 'string', columnType: 'character varying' },
    type: { type: 'string', columnType: 'character varying' },
    url: { type: 'string', columnType: 'character varying' },
    fields: { type: 'json', columnType: 'jsonb' },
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

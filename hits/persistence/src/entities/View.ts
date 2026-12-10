import { EntitySchema } from '@mikro-orm/core'

export class View {
  id!: number

  version!: number

  subject!: string

  resource!: string

  createdAt!: Date
}

export const viewSchema = new EntitySchema<View>({
  class: View,
  tableName: 'view',
  uniques: [{ name: 'IDX_09bdf7cb878aac917493d5dc46', properties: ['subject', 'resource'] }],
  properties: {
    id: { type: 'integer', primary: true, autoincrement: true },
    version: { type: 'integer', default: 0 },
    subject: { type: 'string', columnType: 'character varying' },
    resource: { type: 'string', columnType: 'character varying' },
    createdAt: {
      type: 'datetime',
      columnType: 'timestamp',
      fieldName: 'createdAt',
      defaultRaw: 'now()',
    },
  },
})

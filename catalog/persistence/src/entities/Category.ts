import { EntitySchema }  from '@mikro-orm/core'

import { CategoryGroup } from './CategoryGroup.js'

export class Category {
  id!: string

  name!: string

  group!: CategoryGroup | null

  version = 0

  createdAt = new Date()

  updatedAt = new Date()
}

export const categorySchema = new EntitySchema<Category>({
  class: Category,
  tableName: 'category',
  properties: {
    id: { type: 'uuid', primary: true },
    name: { type: 'string', columnType: 'character varying' },
    group: {
      kind: 'm:1',
      entity: () => CategoryGroup,
      fieldName: 'groupId',
      nullable: true,
    },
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

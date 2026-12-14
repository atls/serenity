import { Collection }   from '@mikro-orm/core'
import { EntitySchema } from '@mikro-orm/core'

import { Category }     from './Category.js'

export class CategoryGroup {
  id!: string

  name!: string

  version = 0

  children = new Collection<Category>(this)

  createdAt = new Date()

  updatedAt = new Date()
}

export const categoryGroupSchema = new EntitySchema<CategoryGroup>({
  class: CategoryGroup,
  tableName: 'category_group',
  properties: {
    id: { type: 'uuid', primary: true },
    name: { type: 'string', columnType: 'character varying' },
    children: { kind: '1:m', entity: () => Category, mappedBy: 'group' },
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

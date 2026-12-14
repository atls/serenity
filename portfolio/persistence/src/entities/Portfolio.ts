import { EntitySchema }        from '@mikro-orm/core'

import { PortfolioImagesType } from './portfolio-images.type.js'

export class Portfolio {
  id!: string

  name!: string

  version = 0

  userId!: string

  images!: Array<string> | null

  createdAt = new Date()

  updatedAt = new Date()
}

export const portfolioSchema = new EntitySchema<Portfolio>({
  class: Portfolio,
  tableName: 'portfolio',
  properties: {
    id: { type: 'uuid', primary: true },
    name: { type: 'string', columnType: 'character varying' },
    userId: { type: 'string', columnType: 'character varying', fieldName: 'userId' },
    images: { type: PortfolioImagesType, nullable: true },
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

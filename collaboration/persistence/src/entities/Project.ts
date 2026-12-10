import { EntitySchema }    from '@mikro-orm/core'

import { BeginningOfWork } from '@collaboration/domain'
import { ProjectStatus }   from '@collaboration/domain'

import { Address }         from './Address.js'
import { StringListType }  from './string-list.type.js'

export class Project {
  id!: string

  version = 0

  customerId!: string

  name!: string

  categoryId!: string

  budget!: number

  legalEntitiesOnly!: boolean

  beginningOfWork!: BeginningOfWork | null

  description!: string | null

  photos!: Array<string>

  createdAt = new Date()

  updatedAt = new Date()

  worksheet = '{}'

  status: ProjectStatus = ProjectStatus.draft

  selectedReplyId!: string | null

  replyCount = 0

  publicationDate!: Date | null

  address = new Address()
}

export const projectSchema = new EntitySchema<Project>({
  class: Project,
  tableName: 'project',
  properties: {
    id: { type: 'string', columnType: 'character varying', primary: true },
    version: { type: 'integer', default: 0 },
    customerId: { type: 'string', columnType: 'character varying', fieldName: 'customerId' },
    name: { type: 'string', columnType: 'character varying' },
    categoryId: { type: 'string', columnType: 'character varying', fieldName: 'categoryId' },
    budget: { type: 'integer' },
    legalEntitiesOnly: { type: 'boolean', fieldName: 'legalEntitiesOnly' },
    beginningOfWork: {
      enum: true,
      items: () => BeginningOfWork,
      nativeEnumName: 'project_beginningofwork_enum',
      fieldName: 'beginningOfWork',
      nullable: true,
    },
    description: { type: 'string', columnType: 'character varying', nullable: true },
    photos: { type: StringListType },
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
    worksheet: { type: 'text', default: '{}' },
    status: {
      enum: true,
      items: () => ProjectStatus,
      nativeEnumName: 'project_status_enum',
      default: ProjectStatus.draft,
    },
    selectedReplyId: {
      type: 'string',
      columnType: 'character varying',
      fieldName: 'selectedReplyId',
      nullable: true,
    },
    replyCount: { type: 'integer', fieldName: 'replyCount', default: 0 },
    publicationDate: {
      type: 'datetime',
      columnType: 'timestamp',
      fieldName: 'publicationDate',
      nullable: true,
    },
    address: { kind: 'embedded', entity: () => Address, prefix: false },
  },
})

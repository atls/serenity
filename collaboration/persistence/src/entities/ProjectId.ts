import { EntitySchema } from '@mikro-orm/core'

export class ProjectId {
  id!: number

  build(): string {
    return `P${String(this.id).padStart(6, '0')}`
  }
}

export const projectIdSchema = new EntitySchema<ProjectId>({
  class: ProjectId,
  tableName: 'project_id',
  properties: {
    id: { type: 'integer', primary: true, autoincrement: true },
  },
})

import { EntitySchema } from '@mikro-orm/core'

export class Activity {
  id!: string

  last!: Date
}

export const activitySchema = new EntitySchema<Activity>({
  class: Activity,
  tableName: 'activity',
  properties: {
    id: { type: 'string', columnType: 'character varying', primary: true },
    last: { type: 'datetime', columnType: 'timestamp' },
  },
})

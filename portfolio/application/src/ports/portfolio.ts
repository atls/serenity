import type { Entry }     from '@portfolio/domain'
import type { Portfolio } from '@portfolio/domain'

export interface Filters {
  id?: Array<string>
  userId?: Array<string>
}

export interface Entries {
  getById: (id: string) => Promise<Portfolio>
  insert: (entry: Portfolio) => Promise<void>
  update: (entry: Portfolio) => Promise<void>
  find: (
    filters?: Filters
  ) => Promise<Array<Omit<Entry, 'images'> & { version: number; images: Array<string> | null }>>
}

import type { Specialist } from '@collaboration/domain'

export interface Specialists {
  getById: (id: string) => Promise<Specialist>
  save: (specialist: Specialist) => Promise<void>
}

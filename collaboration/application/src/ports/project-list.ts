import type { ProjectProperties } from '@collaboration/domain'

export interface ProjectList {
  list: (
    filters: { id?: Array<string>; customerId?: Array<string> },
    includeDrafts: boolean,
    batch: { offset: number; limit: number }
  ) => Promise<Array<ProjectProperties>>
}

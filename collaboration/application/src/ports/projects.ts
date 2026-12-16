import type { Project } from '@collaboration/domain'

export interface Projects {
  nextId: () => Promise<string>
  save: (project: Project) => Promise<void>
  change: <T>(id: string, apply: (project: Project) => Promise<T>) => Promise<T>
}

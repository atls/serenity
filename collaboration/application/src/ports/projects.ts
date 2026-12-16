import type { Project } from '@collaboration/domain'

export interface Projects {
  nextId: () => Promise<string>
  change: <T>(id: string, apply: (project: Project) => Promise<T>) => Promise<T>
  save: (project: Project) => Promise<void>
}

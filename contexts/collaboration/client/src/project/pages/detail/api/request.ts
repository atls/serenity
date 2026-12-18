import type { ProjectsQuery } from '@serenity/api/serenity/public'

import { ProjectsDocument }   from '@serenity/api/serenity/public'

export function request(id: string) {
  return { query: ProjectsDocument, variables: { filters: { id: [id] } } }
}

export function select(data: ProjectsQuery | undefined, id: string) {
  return data?.projects.rows.find((item) => item.id === id)
}

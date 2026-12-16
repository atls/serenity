import type { ProjectsQuery } from '@serenity/api/serenity/public'

import { Overview }           from './fragments/overview/fragment.js'

export function ProjectPage({ project }: { project: ProjectsQuery['projects']['rows'][number] }) {
  return <Overview project={project} />
}

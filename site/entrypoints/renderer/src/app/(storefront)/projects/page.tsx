import type { SearchParams } from '@site/renderer-entrypoint/search'

import { ProjectsPage }      from '@collaboration/client/project/list'
import { search }            from '@collaboration/client/project/list/server'
import { metadata as list }  from '@collaboration/client/project/list/server'
import { searchPage }        from '@site/renderer-entrypoint/search'

export const metadata = list

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const { data, groups, failed } = await searchPage(searchParams, search)
  return <ProjectsPage groups={groups} items={data?.search.projects.rows ?? []} failed={failed} />
}

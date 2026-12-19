import type { SearchParams } from '@site/renderer-entrypoint/search'

import { SpecialistsPage }   from '@collaboration/client/specialist/list'
import { search }            from '@collaboration/client/specialist/list/server'
import { metadata as list }  from '@collaboration/client/specialist/list/server'
import { accessUrl }         from '@site/renderer-entrypoint/navigation'
import { searchPage }        from '@site/renderer-entrypoint/search'

export const metadata = list

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const { data, groups, failed, links } = await searchPage(searchParams, search)
  return (
    <SpecialistsPage
      groups={groups}
      items={data?.search.specialists.rows ?? []}
      failed={failed}
      loginUrl={(path) => accessUrl(links, 'login', path)}
    />
  )
}

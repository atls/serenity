import type { SearchParams }        from '../../request.js'

import { ProjectsPage }             from '@collaboration/client/project/list'
import { FilterCategoriesDocument } from '@serenity/api/serenity/public'
import { search }                   from '@collaboration/client/project/list'
import { metadata as list }         from '@collaboration/client/project/list'

import { storefront }               from '../../request.js'
import { first }                    from '../../request.js'
import { queryOptions }             from '../../request.js'

export const metadata = list

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const [{ q, catId }, { client }] = await Promise.all([searchParams, storefront()])
  const [results, categories] = await Promise.all([
    client.query({ ...search(first(q), first(catId)), ...queryOptions(), errorPolicy: 'all' }),
    client.query({ query: FilterCategoriesDocument, ...queryOptions() }),
  ])
  return (
    <ProjectsPage
      groups={categories.data?.categoryGroups.rows ?? []}
      items={results.data?.search.projects.rows ?? []}
      failed={Boolean(results.error || !results.data)}
    />
  )
}

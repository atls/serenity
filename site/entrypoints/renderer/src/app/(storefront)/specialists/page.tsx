import type { SearchParams }        from '../../request.js'

import { SpecialistsPage }          from '@collaboration/client/specialist/list'
import { FilterCategoriesDocument } from '@serenity/api/serenity/public'
import { search }                   from '@collaboration/client/specialist/list/server'
import { metadata as list }         from '@collaboration/client/specialist/list/server'

import { accessUrl }                from '../../../navigation/links.js'
import { storefront }               from '../../request.js'
import { first }                    from '../../request.js'
import { queryOptions }             from '../../request.js'

export const metadata = list

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const [{ q, catId }, { client, options }] = await Promise.all([searchParams, storefront()])
  const [results, categories] = await Promise.all([
    client.query({ ...search(first(q), first(catId)), ...queryOptions(), errorPolicy: 'all' }),
    client.query({ query: FilterCategoriesDocument, ...queryOptions() }),
  ])
  return (
    <SpecialistsPage
      groups={categories.data?.categoryGroups.rows ?? []}
      items={results.data?.search.specialists.rows ?? []}
      failed={Boolean(results.error || !results.data)}
      loginUrl={(path) => accessUrl(options.links, 'login', path)}
    />
  )
}

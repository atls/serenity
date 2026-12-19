import type { OperationVariables }  from '@apollo/client'
import type { TypedDocumentNode }   from '@apollo/client'

import { FilterCategoriesDocument } from '@serenity/api/serenity/public'
import { storefront }               from '@site/renderer-entrypoint/request'
import { queryOptions }             from '@site/renderer-entrypoint/request'

type Parameter = Array<string> | string | undefined
export type SearchParams = Promise<{ q?: Parameter; catId?: Parameter }>

function first(value: Parameter) {
  return (Array.isArray(value) ? value[0] : value) ?? ''
}

export async function searchPage<Data, Variables extends OperationVariables>(
  params: SearchParams,
  search: (
    query: string,
    category: string
  ) => { query: TypedDocumentNode<Data, Variables>; variables: Variables }
) {
  const [{ q, catId }, { client, options }] = await Promise.all([params, storefront()])
  const [results, categories] = await Promise.all([
    client.query({ ...search(first(q), first(catId)), ...queryOptions(), errorPolicy: 'all' }),
    client.query({ query: FilterCategoriesDocument, ...queryOptions() }),
  ])
  return {
    data: results.data,
    failed: Boolean(results.error || !results.data),
    groups: categories.data?.categoryGroups.rows ?? [],
    links: options.links,
  }
}

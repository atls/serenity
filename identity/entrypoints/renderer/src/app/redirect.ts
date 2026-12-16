import type { Query } from './return-to.js'

import { redirect }   from 'next/navigation'

import { flowQuery }  from './return-to.js'

export interface PageProps {
  searchParams: Promise<Query>
}

export function location(pathname: string, params: URLSearchParams) {
  const search = params.toString()
  return search ? `${pathname}?${search}` : pathname
}

export function checkedQuery(pathname: string, query: Query) {
  const params = flowQuery(query)
  if (
    query.continue !== undefined ||
    (query.return_to !== undefined && params.get('return_to') !== query.return_to)
  ) {
    redirect(location(pathname, params))
  }
  return params
}

export function alias(pathname: string, refresh = false) {
  return async function Page({ searchParams }: PageProps) {
    const params = flowQuery(await searchParams)
    if (refresh && !params.has('refresh')) params.set('refresh', 'true')
    redirect(location(pathname, params))
  }
}

import type { Query }   from './return-to.js'

import { headers }      from 'next/headers'
import { redirect }     from 'next/navigation'

import { destinations } from './return-to.js'
import { flowQuery }    from './return-to.js'

export interface PageProps {
  searchParams: Promise<Query>
}

export function location(pathname: string, params: URLSearchParams) {
  const search = params.toString()
  return search ? `${pathname}?${search}` : pathname
}

export async function checkedQuery(pathname: string, query: Query) {
  const urls = destinations(await headers())
  const params = flowQuery(query, urls)
  if (
    query.continue !== undefined ||
    (query.return_to !== undefined && params.get('return_to') !== query.return_to)
  ) {
    redirect(location(pathname, params))
  }
  return { params, urls }
}

export function alias(pathname: string, refresh = false) {
  return async function Page({ searchParams }: PageProps) {
    const params = flowQuery(await searchParams, destinations(await headers()))
    if (refresh && !params.has('refresh')) params.set('refresh', 'true')
    redirect(location(pathname, params))
  }
}

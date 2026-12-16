import type { NormalizedCacheObject } from '@apollo/client'

import { headers }                    from 'next/headers'

import { CatalogCategoriesDocument }  from '@serenity/api/serenity/public'
import { MeDocument }                 from '@serenity/api/serenity/public'
import { resolveSessionUser }         from '@identity/kratos-adapter/session'
import { createClient }               from '@serenity/api/serenity/public/client'
import { resolveServerGatewayUrl }    from '@serenity/api/serenity/public/client'

import { links }                      from './links.js'

export async function storefront() {
  const cookie = (await headers()).get('cookie') ?? undefined
  const apolloUrl =
    process.env.PUBLIC_GATEWAY_URL ??
    (process.env.NODE_ENV === 'production' ? '/graphql' : 'http://localhost:4000/')
  const url = resolveServerGatewayUrl(apolloUrl, process.env.INTERNAL_GATEWAY_URL)
  const client = createClient({ apolloUrl: url }, cookie)
  const context = {
    fetchOptions: { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000) },
  }
  const [user] = await Promise.all([
    resolveSessionUser(cookie),
    client.query({ query: CatalogCategoriesDocument, context }),
  ])
  if (user) await client.query({ query: MeDocument, context })
  const props = () => ({
    navigation: links(),
    user,
    apolloUrl,
    apolloState: client.extract() as NormalizedCacheObject,
  })
  return { client, context, props, user }
}

type Parameter = Array<string> | string | undefined
export type SearchParams = Promise<{ q?: Parameter; catId?: Parameter }>

export function first(value: Parameter) {
  return (Array.isArray(value) ? value[0] : value) ?? ''
}

import { headers }                 from 'next/headers'
import { cache }                   from 'react'

import { MeDocument }              from '@serenity/api/serenity/public'
import { resolveSessionUser }      from '@identity/kratos/session'
import { createClient }            from '@serenity/api/serenity/public/client'

import { publicConfig }            from '../config.js'
import { resolveServerGatewayUrl } from '../config.js'

export function queryOptions() {
  return {
    fetchPolicy: 'no-cache' as const,
    context: {
      fetchOptions: { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000) },
    },
  }
}
export const storefront = cache(async () => {
  const cookie = (await headers()).get('cookie') ?? undefined
  const options = publicConfig(process.env)
  const apolloUrl = resolveServerGatewayUrl(options.apolloUrl, process.env.INTERNAL_GATEWAY_URL)
  const client = createClient({ ...options, apolloUrl }, cookie)
  const user = await resolveSessionUser(cookie)
  const { data } = user ? await client.query({ query: MeDocument, ...queryOptions() }) : {}
  const me = data?.me?.id === user ? data.me : null
  return { client, options, user, me }
})

type Parameter = Array<string> | string | undefined
export type SearchParams = Promise<{ q?: Parameter; catId?: Parameter }>
export function first(value: Parameter) {
  return (Array.isArray(value) ? value[0] : value) ?? ''
}

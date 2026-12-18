import type { NormalizedCacheObject } from '@apollo/client'

import { headers }                    from 'next/headers'

import { CatalogCategoriesDocument }  from '@serenity/api/serenity/public'
import { MeDocument }                 from '@serenity/api/serenity/public'
import { resolveSessionUser }         from '@identity/kratos/session'
import { createClient }               from '@serenity/api/serenity/public/client'
import { footerLinks }                from '@serenity/ui/footer'

import { publicConfig }               from '../config.js'
import { resolveServerGatewayUrl }    from '../config.js'

export async function storefront() {
  const cookie = (await headers()).get('cookie') ?? undefined
  const options = publicConfig(process.env)
  const apolloUrl = resolveServerGatewayUrl(options.apolloUrl, process.env.INTERNAL_GATEWAY_URL)
  const client = createClient({ ...options, apolloUrl }, cookie)
  const context = {
    fetchOptions: { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000) },
  }
  const [user] = await Promise.all([
    resolveSessionUser(cookie),
    client.query({ query: CatalogCategoriesDocument, context }),
  ])
  if (user) await client.query({ query: MeDocument, context })
  const props = () => ({
    ...options,
    user,
    apolloState: client.extract() as NormalizedCacheObject,
    name: process.env.SERENITY_BRAND_NAME || 'Serenity',
    logo: process.env.SERENITY_LOGO_URL,
    footer: footerLinks(process.env),
  })
  return { client, context, props, user }
}

type Parameter = Array<string> | string | undefined
export type SearchParams = Promise<{ q?: Parameter; catId?: Parameter }>
export function first(value: Parameter) {
  return (Array.isArray(value) ? value[0] : value) ?? ''
}

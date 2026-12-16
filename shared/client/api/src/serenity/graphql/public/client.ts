import type { NormalizedCacheObject } from '@apollo/client'

import { ApolloClient }               from '@apollo/client'
import { InMemoryCache }              from '@apollo/client'

import { createGatewayLink }          from './gateway-link.js'

export { resolveServerGatewayUrl } from './gateway-link.js'

export interface ClientOptions {
  apolloUrl: string
  apolloState?: NormalizedCacheObject
  token?: string | null
}

export function createClient({ apolloUrl, apolloState, token }: ClientOptions, cookie?: string) {
  const cache = new InMemoryCache({
    typePolicies: {
      User: {
        fields: {
          profile: { merge: true },
        },
      },
    },
  })
  if (apolloState) cache.restore(apolloState)
  return new ApolloClient({
    cache,
    ssrMode: typeof window === 'undefined',
    link: createGatewayLink({
      uri: apolloUrl,
      headers: { ...(token ? { authorization: token } : {}), ...(cookie ? { cookie } : {}) },
    }),
  })
}

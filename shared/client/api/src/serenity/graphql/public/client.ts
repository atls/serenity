import type { NormalizedCacheObject } from '@apollo/client'

import { ApolloClient }               from '@apollo/client'
import { InMemoryCache }              from '@apollo/client'
import { HttpLink }                   from '@apollo/client'
export interface ClientOptions {
  apolloUrl: string
  credentials?: RequestCredentials
  apolloState?: NormalizedCacheObject
}

export function createClient(
  { apolloUrl, apolloState, credentials }: ClientOptions,
  cookie?: string
) {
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
    link: new HttpLink({
      uri: apolloUrl,
      headers: cookie ? { cookie } : {},
      credentials: credentials ?? 'same-origin',
    }),
  })
}

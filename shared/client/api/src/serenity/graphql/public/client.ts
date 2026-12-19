import { ApolloClient }  from '@apollo/client'
import { InMemoryCache } from '@apollo/client'
import { HttpLink }      from '@apollo/client'
export interface ClientOptions {
  apolloUrl: string
  credentials?: RequestCredentials
}

export function createClient({ apolloUrl, credentials }: ClientOptions, cookie?: string) {
  const cache = new InMemoryCache({
    typePolicies: {
      User: {
        fields: {
          profile: { merge: true },
        },
      },
    },
  })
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

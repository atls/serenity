import type { ApolloClient }    from '@apollo/client'

import { CabinetWorksDocument } from '@serenity/api/serenity/public'

export async function works(client: ApolloClient, owner: string, id?: string) {
  const { data, error } = await client.query({
    errorPolicy: 'all',
    query: CabinetWorksDocument,
    variables: id ? { id } : {},
    fetchPolicy: 'no-cache',
    context: {
      fetchOptions: { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000) },
    },
  })
  if (error || data?.me?.id !== owner) return null
  return data.me.portfolio
}

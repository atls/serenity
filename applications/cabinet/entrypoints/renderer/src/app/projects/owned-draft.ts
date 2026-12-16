import type { ApolloClient }    from '@apollo/client'

import { CabinetDraftDocument } from '@serenity/api/serenity/public'

export async function ownedDraft(client: ApolloClient, owner: string, id: string) {
  const { data } = await client.query({
    query: CabinetDraftDocument,
    variables: { id },
    fetchPolicy: 'no-cache',
    context: {
      fetchOptions: { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000) },
    },
  })
  if (data?.me?.id !== owner) return undefined
  return data.me.projects.find((row) => row.id === id && row.status === 'draft')
}

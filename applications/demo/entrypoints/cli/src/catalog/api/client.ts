import type { TypedDocumentNode } from '@graphql-typed-document-node/core'

import { print }                  from 'graphql'

export const execute = async <Data, Variables>(
  endpoint: URL,
  document: TypedDocumentNode<Data, Variables>,
  variables: Variables
): Promise<Data> => {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    redirect: 'error',
    signal: AbortSignal.timeout(10000),
    body: JSON.stringify({ query: print(document), variables }),
  })
  if (!response.ok) throw new Error(`Catalog returned HTTP ${response.status}`)
  const result = (await response.json()) as { data?: Data; errors?: Array<unknown> }
  if (!result.data || result.errors?.length) throw new Error('Catalog operation failed')
  return result.data
}

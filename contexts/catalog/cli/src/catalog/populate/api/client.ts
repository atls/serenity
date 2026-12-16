import type { TypedDocumentNode } from '@graphql-typed-document-node/core'

import { print }                  from 'graphql'

import { CatalogError }           from '../errors/catalog.js'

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
  }).catch((cause: unknown) => {
    throw new CatalogError('Catalog gateway is unavailable', { cause })
  })
  if (!response.ok) throw new CatalogError(`Catalog returned HTTP ${response.status}`)
  const result = (await response.json().catch((cause: unknown) => {
    throw new CatalogError('Invalid catalog response', { cause })
  })) as { data?: Data; errors?: Array<unknown> }
  if (!result.data || result.errors?.length) throw new CatalogError('Catalog operation failed')
  return result.data
}

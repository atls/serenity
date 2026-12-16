import type { Client }  from 'typesense'
import type { common }  from '@protos/interfaces'

import { RpcException } from '@nestjs/microservices'
import { status }       from '@grpc/grpc-js'

export const filterValue = (value: string) => {
  if (!/^[a-zA-Z0-9_-]+$/u.test(value)) {
    throw new RpcException({ code: status.INVALID_ARGUMENT, message: 'Invalid search filter' })
  }
  return value
}

export const searchDocuments = async (
  client: Client,
  collection: string,
  fields: string,
  filters: Array<string>,
  request: {
    query?: string | null
    pager?: common.Pager | null
    filters?: { id?: Array<string> | null } | null
  }
) => {
  const { query, pager } = request
  const ids = request.filters?.id
  if (ids?.length) filters.push(`id:=[${ids.map(filterValue).join(',')}]`)
  const offset = pager?.offset ?? 0
  const limit = pager?.take ?? 10
  if (offset < 0 || limit < 1 || limit > 250)
    throw new RpcException({ code: status.INVALID_ARGUMENT, message: 'Invalid search page' })
  const { hits, found } = await client
    .collections<{ id: string }>(collection)
    .documents()
    .search({
      q: query?.trim() || '*',
      query_by: fields,
      filter_by: filters.join(' && '),
      offset,
      limit,
      include_fields: 'id',
    })
  const rows = (hits ?? []).map((hit) => ({
    id: hit.document.id,
    score: Math.fround(hit.text_match),
  }))
  return { rows, pageInfo: { hasNext: offset + rows.length < found } }
}

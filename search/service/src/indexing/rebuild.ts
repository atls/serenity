import type { Observable }         from 'rxjs'
import type { Client }             from 'typesense'
import type { common }             from '@protos/interfaces'

import { IncompleteDocumentError } from './errors/incomplete-document.js'
import { readSource }              from '../sources.js'

const batchSize = 25

type Page = { rows?: Array<{ id?: string | null }> | null; pageInfo?: common.PageInfo | null }

const identifier = (row: unknown) => {
  if (
    !row ||
    typeof row !== 'object' ||
    !('id' in row) ||
    typeof row.id !== 'string' ||
    !/^[a-zA-Z0-9_-]+$/u.test(row.id)
  )
    throw new IncompleteDocumentError()
  return row.id
}

export const rebuild = async (
  client: Client,
  collection: string,
  read: (pager: common.Pager) => Observable<Page>,
  refresh: (id: string) => Promise<void>
) => {
  const ids = new Set<string>()
  const collect = async (offset: number): Promise<void> => {
    const { rows, pageInfo } = await readSource(read({ offset, take: batchSize }))
    if (
      !rows ||
      !pageInfo ||
      typeof pageInfo.hasNext !== 'boolean' ||
      (pageInfo.hasNext && !rows.length)
    )
      throw new IncompleteDocumentError()
    for (const row of rows) {
      const id = identifier(row)
      if (ids.has(id)) throw new IncompleteDocumentError()
      ids.add(id)
    }
    if (pageInfo.hasNext) await collect(offset + rows.length)
  }
  await collect(0)
  const exported = await client.collections(collection).documents().export({ include_fields: 'id' })
  for (const record of exported.split('\n')) {
    if (record.trim()) ids.add(identifier(JSON.parse(record)))
  }
  const pending = [...ids]
  const batch = async (start: number): Promise<void> => {
    if (start >= pending.length) return
    const results = await Promise.allSettled(pending.slice(start, start + batchSize).map(refresh))
    const failed = results.find((result) => result.status === 'rejected')
    if (failed) throw failed.reason
    await batch(start + batchSize)
  }
  await batch(0)
}

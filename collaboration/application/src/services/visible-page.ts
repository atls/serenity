interface Batch {
  offset: number
  limit: number
}

export const visiblePage = async <T>(
  pager: { offset?: number; take?: number } | null | undefined,
  load: (batch: Batch) => Promise<{ scanned: number; visible: Array<T> }>
) => {
  const offset = Math.max(pager?.offset ?? 0, 0)
  const take = pager ? Math.max(pager.take || 25, 1) : Infinity
  const limit = Math.min(take + 1, 50)
  const rows: Array<T> = []
  let skip = offset
  let cursor = 0
  for (;;) {
    // The database cursor counts candidates; the caller's offset counts permitted records.
    // eslint-disable-next-line no-await-in-loop -- The next range depends on the number of visible records.
    const { scanned, visible } = await load({ offset: cursor, limit })
    for (const row of visible) {
      if (skip > 0) skip -= 1
      else if (rows.length === take) return { rows, pageInfo: { hasNext: true } }
      else rows.push(row)
    }
    if (scanned < limit) return { rows, pageInfo: { hasNext: false } }
    cursor += scanned
  }
}

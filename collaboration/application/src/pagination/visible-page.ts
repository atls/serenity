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
  const scan = async (
    cursor: number
  ): Promise<{ rows: Array<T>; pageInfo: { hasNext: boolean } }> => {
    const { scanned, visible } = await load({ offset: cursor, limit })
    for (const row of visible) {
      if (skip > 0) skip -= 1
      else if (rows.length === take) return { rows, pageInfo: { hasNext: true } }
      else rows.push(row)
    }
    if (scanned < limit) return { rows, pageInfo: { hasNext: false } }
    return scan(cursor + scanned)
  }
  return scan(0)
}

const pageSize = 5
export function paginate(total: number, requested: number) {
  const last = Math.ceil(total / pageSize)
  const current = Math.max(1, Math.min(requested, last))
  const offset = (current - 1) * pageSize
  const pages: Array<number> = []
  if (last > 0) pages.push(1)
  for (let next = Math.max(2, current - 1); next <= Math.min(current + 1, last - 1); next += 1)
    pages.push(next)
  if (last > 1) pages.push(last)
  return { current, offset, end: Math.min(offset + pageSize, total), pages }
}

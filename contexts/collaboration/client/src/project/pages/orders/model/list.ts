import type { CabinetOrdersQuery } from '@serenity/api/serenity/public'

type Parameter = Array<string> | string | undefined
type Status = 'active' | 'all' | 'completed'
const size = 5

export function selection({ status, page }: { status?: Parameter; page?: Parameter }): {
  status: Status
  page: number
} {
  const value = typeof page === 'string' && /^[1-9]\d*$/.test(page) ? Number(page) : 1
  return {
    status: status === 'active' || status === 'completed' ? status : 'all',
    page: Number.isSafeInteger(value) ? value : 1,
  }
}

export function link(status: Status, page = 1) {
  const params = new URLSearchParams()
  if (status !== 'all') params.set('status', status)
  if (page > 1) params.set('page', String(page))
  return params.size ? `/projects?${params.toString()}` : '/projects'
}

function pages(page: number, last: number) {
  const result: Array<number | null> = []
  for (const value of [1, page - 1, page, page + 1, last]
    .filter((n) => n > 0 && n <= last)
    .sort((a, b) => a - b)) {
    const previous = result.at(-1)
    if (previous === value) continue
    if (previous && value > previous + 1) result.push(value === previous + 2 ? previous + 1 : null)
    result.push(value)
  }
  return result
}

export function orders(
  owner: string,
  data: CabinetOrdersQuery | undefined,
  { page: requested, status }: ReturnType<typeof selection>
) {
  if (data?.me?.id !== owner) return null
  const filtered = data.me.projects
    .filter(
      (row) =>
        status === 'all' ||
        (status === 'active' && row.status === 'performed') ||
        (status === 'completed' && row.status === 'completed')
    )
    .reverse()
  const total = filtered.length
  const last = Math.max(1, Math.ceil(total / size))
  const page = Math.min(requested, last)
  const offset = (page - 1) * size
  const rows = filtered.slice(offset, offset + size)
  return {
    rows,
    page,
    total,
    status,
    pages: pages(page, last),
    start: offset + 1,
    end: offset + rows.length,
  }
}

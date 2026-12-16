import type { CabinetOrdersQuery } from '@serenity/api/serenity/public'

import { paginate }                from '../../../widgets/pagination/model.js'
import { selection }               from '../../../widgets/pagination/model.js'
import { destination }             from '../../../widgets/pagination/model.js'
export { selection }
export const link = (status: ReturnType<typeof selection>['status'], page = 1) =>
  destination('/projects', status, page)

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
  return { status, ...paginate(filtered, requested) }
}

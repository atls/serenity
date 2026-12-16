import type { CabinetRepliesQuery } from '@serenity/api/serenity/public'

import { selection }                from '../../../widgets/pagination/model.js'
import { destination }              from '../../../widgets/pagination/model.js'
import { paginate }                 from '../../../widgets/pagination/model.js'

export { selection }
export const link = (status: ReturnType<typeof selection>['status'], page = 1) =>
  destination('/replies', status, page)

type Offer = NonNullable<CabinetRepliesQuery['me']>['replies'][number]

function stateOf({
  status,
  project,
}: Offer):
  | 'candidate'
  | 'chosen'
  | 'closed'
  | 'completed'
  | 'denied'
  | 'new'
  | 'performed'
  | 'rejected'
  | 'unknown' {
  if (status === 'denied' || status === 'rejected' || status === 'completed') return status
  if (project.status === 'completed' || (project.status === 'performed' && status !== 'performed'))
    return 'closed'
  if (status === 'performed' || status === 'candidate' || status === 'new') return status
  if (status === 'chosen' && project.status === 'selected') return 'chosen'
  return 'unknown'
}

export function replies(
  owner: string,
  data: CabinetRepliesQuery | undefined,
  { page, status }: ReturnType<typeof selection>
) {
  if (!owner || data?.me?.id !== owner) return null
  const items = data.me.replies
    .map((offer) => {
      const { messages } = offer.discussion
      return {
        id: offer.id,
        project: offer.project,
        state: stateOf(offer),
        latest: messages.at(-1)?.content,
        count: messages.length,
      }
    })
    .filter(
      (row) =>
        status === 'all' ||
        (status === 'active'
          ? row.state === 'performed'
          : ['completed', 'closed', 'rejected', 'denied'].includes(row.state))
    )
  return { status, ...paginate(items, page) }
}

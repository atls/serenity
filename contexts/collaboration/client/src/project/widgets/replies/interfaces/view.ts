import type { ProjectRepliesQuery } from '@serenity/api/serenity/public'
import type { IntlShape }           from 'react-intl'

import type { useReplies }          from '../hook/hook.js'
export type ViewProps = Partial<ReturnType<typeof useReplies>> & {
  isOwner?: boolean
  ownerName?: { firstName?: string; lastName?: string }
  status?: string
  profile?: Partial<NonNullable<NonNullable<ProjectRepliesQuery['me']>['profile']>>
  intl: IntlShape
  activeFilter?: string
  onFilterReplies?: (key: string) => void
  registrationUrl?: string
  loginUrl?: string
}

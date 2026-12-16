import type { IntlShape } from 'react-intl'

export interface AccountActions {
  intl: IntlShape
  onLogout: () => void
  onOpenSettings: () => void
  onOpenPortfolio: () => void
  onOpenSubscription: () => void
  onOpenMyProjects: () => void
  onOpenNewMyProjects: () => void
  onOpenMyReplies: () => void
}

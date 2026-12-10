import type { IntlShape } from 'react-intl'

export interface NavigationProfile {
  type?: string
  name?: string
  photo?: { url: string } | null
  account?: { type: string } | null
}

interface AccountActions {
  intl: IntlShape
  onLogout: () => void
  onOpenSettings: () => void
  onOpenPortfolio: () => void
  onOpenSubscription: () => void
  onOpenMyProjects: () => void
  onOpenNewMyProjects: () => void
  onOpenMyReplies: () => void
}

export type ProfileProps = NavigationProfile & AccountActions

export interface NavigationProps extends AccountActions {
  profile: NavigationProfile
  visibleMenu: boolean
  visibleCatalog: boolean
  openMenu: () => void
  closeMenu: () => void
  openCatalog: () => void
  closeCatalog: () => void
  onLogin: () => void
}

export interface DrawerProps extends AccountActions {
  type?: string
  visible: boolean
  onClose: () => void
  onOpenCatalog: () => void
  onLogin: () => void
}

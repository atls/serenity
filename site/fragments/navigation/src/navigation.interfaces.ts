import type { IntlShape } from 'react-intl'

export interface NavigationProfile {
  type?: string
  name?: string
  photo?: { url: string } | null
  account?: { type: string } | null
}

export interface AccountLinks {
  settings: string
  logout: string
}
export interface NavigationActions extends AccountLinks {
  onLogin: () => void
}
interface AccountActions extends NavigationActions {
  intl: IntlShape
}

export type ProfileProps = AccountLinks & NavigationProfile & { intl: IntlShape }

export interface NavigationProps extends AccountActions {
  profile: NavigationProfile
  visibleMenu: boolean
  visibleCatalog: boolean
  openMenu: () => void
  closeMenu: () => void
  openCatalog: () => void
  closeCatalog: () => void
}

export interface DrawerProps extends AccountActions {
  visible: boolean
  onClose: () => void
}

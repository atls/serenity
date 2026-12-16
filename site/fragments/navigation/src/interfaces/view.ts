import type { IntlShape }  from 'react-intl'

import type { Props }      from './props.js'
import type { useProfile } from '../hook/hook.js'

export interface View {
  intl: IntlShape
  menu: Props
  profile: ReturnType<typeof useProfile>
  visibleMenu: boolean
  visibleCatalog: boolean
  openMenu: () => void
  closeMenu: () => void
  openCatalog: () => void
  closeCatalog: () => void
}

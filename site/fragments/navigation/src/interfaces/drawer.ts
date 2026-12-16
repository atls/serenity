import type { IntlShape } from 'react-intl'

import type { Props }     from './props.js'

export interface Drawer {
  intl: IntlShape
  menu: Props
  type?: string
  visible: boolean
  onClose: () => void
  onOpenCatalog: () => void
}

import type { IntlShape }  from 'react-intl'

import type { Props }      from './props.js'
import type { useProfile } from '../hook/hook.js'

export type Profile = ReturnType<typeof useProfile> & {
  intl: IntlShape
  menu: Props
}

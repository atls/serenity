import { intl }        from '@collaboration/client/intl'
import { displayName } from '@collaboration/client/specialist/name'

import { unnamed }     from './locales/messages.js'

export function specialistTitle(item: Parameters<typeof displayName>[0]) {
  return displayName(item) || intl.formatMessage(unnamed)
}

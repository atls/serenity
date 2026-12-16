import type { IntlShape } from 'react-intl'

import messages           from './locales/messages.js'

export function metadata(intl: IntlShape) {
  return {
    title: intl.formatMessage(messages.title),
    description: intl.formatMessage(messages.description),
  }
}

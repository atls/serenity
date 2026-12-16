import { createIntl } from 'react-intl/server'

import { messages }   from './locales/messages.js'

export function metadata(mode: 'create' | 'edit' | 'title') {
  const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
  return {
    title: `${intl.formatMessage(messages[mode])} | Serenity`,
    description: intl.formatMessage(messages.description),
    robots: { index: false, follow: false },
  }
}

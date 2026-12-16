import { createIntl } from 'react-intl/server'

import { messages }   from './locales/messages.js'

export function metadata(editing: boolean) {
  const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
  return {
    title: `${intl.formatMessage(editing ? messages.edit : messages.title)} | Serenity`,
    description: intl.formatMessage(messages.description),
    robots: { index: false, follow: false },
  }
}

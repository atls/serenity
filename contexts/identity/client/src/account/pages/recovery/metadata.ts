import { createIntl } from 'react-intl/server'

import confirmation   from './locales/confirmation.js'
import messages       from './locales/messages.js'
const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
export const metadata = {
  title: `${intl.formatMessage(messages.resetPassword)} | Serenity`,
  description: intl.formatMessage(messages.description),
}

export const completionMetadata = {
  title: `${intl.formatMessage(confirmation.resetPassword)} | Serenity`,
  description: intl.formatMessage(confirmation.description),
}

import { createIntl } from 'react-intl/server'

import messages       from './locales/messages.js'
const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
export const metadata = {
  title: `${intl.formatMessage(messages.profileSettings)} | Serenity`,
  description: intl.formatMessage(messages.description),
}

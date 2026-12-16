import { createIntl } from 'react-intl/server'

export const locale = 'ru'

export const getIntl = () => createIntl({ locale, defaultLocale: locale })

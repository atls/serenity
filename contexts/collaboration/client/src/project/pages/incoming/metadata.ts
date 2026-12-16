import { createIntl } from 'react-intl/server'

const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
const title = intl.formatMessage({
  id: 'cabinet.incoming.title',
  defaultMessage: 'Отклики на заказ',
})
export const metadata = {
  title: `${title} | Serenity`,
  description: intl.formatMessage({
    id: 'cabinet.incoming.description',
    defaultMessage: 'Предложения исполнителей по вашему заказу, их профили и работы.',
  }),
  robots: { index: false, follow: false },
}

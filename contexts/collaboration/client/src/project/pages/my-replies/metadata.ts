import { createIntl } from 'react-intl/server'
const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
const title = intl.formatMessage({
  id: 'cabinet.replies.title',
  defaultMessage: 'Мои отклики',
})
export const metadata = {
  title: `${title} | Serenity`,
  description: intl.formatMessage({
    id: 'cabinet.replies.description',
    defaultMessage: 'Ваши отклики на заказы, ответы заказчиков и обсуждение условий.',
  }),
  robots: { index: false, follow: false },
}

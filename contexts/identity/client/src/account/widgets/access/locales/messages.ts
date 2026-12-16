import { defineMessages } from 'react-intl'

export const messages = defineMessages({
  back: { id: 'account.access.back', defaultMessage: 'Назад' },
  invalidEmail: { id: 'account.access.invalidEmail', defaultMessage: 'Проверьте адрес почты' },
  invalidLink: {
    id: 'account.access.invalidLink',
    defaultMessage: 'Ссылка недействительна или устарела. Запросите новую.',
  },
  verified: { id: 'account.access.verified', defaultMessage: 'Почта подтверждена' },
})

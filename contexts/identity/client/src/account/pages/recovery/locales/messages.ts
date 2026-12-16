import { defineMessages } from 'react-intl/server'

export default defineMessages({
  resetPassword: {
    id: `@identity/recovery-fragment.reset_password`,
    defaultMessage: 'Восстановление пароля',
  },
  email: {
    id: `@identity/recovery-fragment.email`,
    defaultMessage: 'Ваша почта',
  },
  sendMail: {
    id: `@identity/recovery-fragment.send_mail`,
    defaultMessage: 'Выслать письмо',
  },
  error: {
    id: 'account.recovery.error',
    defaultMessage: 'Не удалось запросить письмо. Повторите попытку.',
  },
  sent: {
    id: 'account.recovery.sent',
    defaultMessage: 'Если адрес зарегистрирован, на него придёт письмо со ссылкой.',
  },
  description: {
    id: `@identity/recovery-page.description`,
    defaultMessage: 'Мы собрали лучших мастеров в одном месте',
  },
})

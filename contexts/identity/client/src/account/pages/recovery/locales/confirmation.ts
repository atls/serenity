import { defineMessages } from 'react-intl/server'

export default defineMessages({
  resetPassword: {
    id: `@identity/recovery-complete-page.reset_password`,
    defaultMessage: 'Восстановление пароля',
  },
  description: {
    id: `@identity/recovery-complete-page.description`,
    defaultMessage:
      'Вам на почту была отправлена ссылка на восстановление пароля. Пройдите по ней чтобы завершить восстановление. Или вернитесь на главную',
  },
  backToMain: {
    id: `@identity/recovery-complete-page.back_to_main`,
    defaultMessage: 'Вернуться на главную',
  },
})

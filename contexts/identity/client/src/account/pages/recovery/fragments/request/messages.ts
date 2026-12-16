import { defineMessages } from 'react-intl'

const metadata = { name: '@identity/recovery-fragment' }

export default defineMessages({
  resetPassword: {
    id: `${metadata.name}.reset_password`,
    defaultMessage: 'Восстановление пароля',
  },
  email: {
    id: `${metadata.name}.email`,
    defaultMessage: 'Ваша почта',
  },
  sendMail: {
    id: `${metadata.name}.send_mail`,
    defaultMessage: 'Выслать письмо',
  },
})

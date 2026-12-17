import { defineMessage }  from 'react-intl'
import { defineMessages } from 'react-intl'

const messages = defineMessages({
  subject: {
    id: `@email/reset-password-template.subject`,
    defaultMessage: 'Сброс пароля',
  },
  press: {
    id: `@email/reset-password-template.press`,
    defaultMessage: 'Для смены пароля нажмите кнопку ниже:',
  },
  changePassword: {
    id: `@email/reset-password-template.change_password`,
    defaultMessage: 'Сменить пароль',
  },
  ignore: {
    id: `@email/reset-password-template.ignore`,
    defaultMessage: 'Если вы не создали эту учетную запись, просто проигнорируйте это сообщение.',
  },
  webVersion: {
    id: `@email/reset-password-template.web_version`,
    defaultMessage: 'Web-версия',
  },
})

export default {
  ...messages,
  resetPassword: defineMessage<{ site: string }>({
    id: `@email/reset-password-template.reset_password`,
    defaultMessage: 'Сброс пароля на {site}',
  }),
  description: defineMessage<{ site: string }>({
    id: `@email/reset-password-template.description`,
    defaultMessage: 'Мы получили запрос на восстановление пароля к Вашему аккаунту на {site}',
  }),
}

import { defineMessage }  from 'react-intl'
import { defineMessages } from 'react-intl'

const scope = 'email.recovery'

const messages = defineMessages({
  subject: {
    id: `${scope}.subject`,
    defaultMessage: 'Сброс пароля',
  },
  press: {
    id: `${scope}.press`,
    defaultMessage: 'Для смены пароля нажмите кнопку ниже:',
  },
  changePassword: {
    id: `${scope}.change_password`,
    defaultMessage: 'Сменить пароль',
  },
  ignore: {
    id: `${scope}.ignore`,
    defaultMessage: 'Если вы не создали эту учетную запись, просто проигнорируйте это сообщение.',
  },
  webVersion: {
    id: `${scope}.web_version`,
    defaultMessage: 'Web-версия',
  },
})

export default {
  ...messages,
  resetPassword: defineMessage<{ site: string }>({
    id: `${scope}.reset_password`,
    defaultMessage: 'Сброс пароля на {site}',
  }),
  description: defineMessage<{ site: string }>({
    id: `${scope}.description`,
    defaultMessage: 'Мы получили запрос на восстановление пароля к Вашему аккаунту на {site}',
  }),
}

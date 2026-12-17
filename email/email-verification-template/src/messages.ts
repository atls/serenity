import { defineMessage }  from 'react-intl'
import { defineMessages } from 'react-intl'

const scope = 'email.verification'

const messages = defineMessages({
  subject: {
    id: `${scope}.subject`,
    defaultMessage: 'Подтверждение Email адреса',
  },
  activateDescription: {
    id: `${scope}.activate_description`,
    defaultMessage:
      'Чтобы начать пользоваться сервисом, активируйте свой аккаунт, нажав на кнопку ниже:',
  },
  activate: {
    id: `${scope}.activate`,
    defaultMessage: 'Активировать аккаунт',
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
  welcome: defineMessage<{ site: string }>({
    id: `${scope}.welcome`,
    defaultMessage: 'Добро пожаловать на {site}!',
  }),
}

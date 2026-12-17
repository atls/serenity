import { defineMessage }  from 'react-intl'
import { defineMessages } from 'react-intl'

const messages = defineMessages({
  subject: {
    id: `@email/email-verification-template.subject`,
    defaultMessage: 'Подтверждение Email адреса',
  },
  activateDescription: {
    id: `@email/email-verification-template.activate_description`,
    defaultMessage:
      'Чтобы начать пользоваться сервисом, активируйте свой аккаунт, нажав на кнопку ниже:',
  },
  activate: {
    id: `@email/email-verification-template.activate`,
    defaultMessage: 'Активировать аккаунт',
  },
  ignore: {
    id: `@email/email-verification-template.ignore`,
    defaultMessage: 'Если вы не создали эту учетную запись, просто проигнорируйте это сообщение.',
  },
  webVersion: {
    id: `@email/email-verification-template.web_version`,
    defaultMessage: 'Web-версия',
  },
})

export default {
  ...messages,
  welcome: defineMessage<{ site: string }>({
    id: `@email/email-verification-template.welcome`,
    defaultMessage: 'Добро пожаловать на {site}!',
  }),
}

import { defineMessage }  from 'react-intl'
import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

const messages = defineMessages({
  subject: {
    id: `${metadata.name}.subject`,
    defaultMessage: 'Подтверждение Email адреса',
  },
  activateDescription: {
    id: `${metadata.name}.activate_description`,
    defaultMessage:
      'Чтобы начать пользоваться сервисом, активируйте свой аккаунт, нажав на кнопку ниже:',
  },
  activate: {
    id: `${metadata.name}.activate`,
    defaultMessage: 'Активировать аккаунт',
  },
  ignore: {
    id: `${metadata.name}.ignore`,
    defaultMessage: 'Если вы не создали эту учетную запись, просто проигнорируйте это сообщение.',
  },
  webVersion: {
    id: `${metadata.name}.web_version`,
    defaultMessage: 'Web-версия',
  },
})

export default {
  ...messages,
  welcome: defineMessage<{ site: string }>({
    id: `${metadata.name}.welcome`,
    defaultMessage: 'Добро пожаловать на {site}!',
  }),
}

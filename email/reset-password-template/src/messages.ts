import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  subject: {
    id: `${metadata.name}.subject`,
    defaultMessage: 'Сброс пароля',
  },
  resetPassword: {
    id: `${metadata.name}.reset_password`,
    defaultMessage: 'Сброс пароля на {site}',
  },
  description: {
    id: `${metadata.name}.description`,
    defaultMessage: 'Мы получили запрос на восстановление пароля к Вашему аккаунту на {site}',
  },
  press: {
    id: `${metadata.name}.press`,
    defaultMessage: 'Для смены пароля нажмите кнопку ниже:',
  },
  changePassword: {
    id: `${metadata.name}.change_password`,
    defaultMessage: 'Сменить пароль',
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

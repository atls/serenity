import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  profileSettings: {
    id: `${metadata.name}.profile_settings`,
    defaultMessage: 'Редактирование профиля',
  },
  enterNewEmail: {
    id: `${metadata.name}.enter_new_email`,
    defaultMessage: 'Введите новую почту',
  },
  confirmPassword: {
    id: `${metadata.name}.confirm_password`,
    defaultMessage: 'Подтвердите пароль',
  },
  save: {
    id: `${metadata.name}.save`,
    defaultMessage: 'Сохранить',
  },
})

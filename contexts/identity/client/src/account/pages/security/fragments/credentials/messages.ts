import { defineMessages } from 'react-intl'

const metadata = { name: '@identity/settings-fragment' }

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

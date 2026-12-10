import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  signup: {
    id: `${metadata.name}.signup`,
    defaultMessage: 'Зарегистрироваться',
  },
  specialist: {
    id: `${metadata.name}.specialist`,
    defaultMessage: 'Я исполнитель',
  },
  customer: {
    id: `${metadata.name}.customer`,
    defaultMessage: 'Я заказчик',
  },
  email: {
    id: `${metadata.name}.email`,
    defaultMessage: 'Ваша почта',
  },
  enterPassword: {
    id: `${metadata.name}.enter_password`,
    defaultMessage: 'Введите пароль',
  },
  confirmPassword: {
    id: `${metadata.name}.confirm_password`,
    defaultMessage: 'Подтвердите пароль',
  },
  createAccount: {
    id: `${metadata.name}.create_account`,
    defaultMessage: 'Создать аккаунт',
  },
  passwordsDoNotMatch: {
    id: `${metadata.name}.passwords_do_not_match`,
    defaultMessage: 'Пароли не совпадают',
  },
})

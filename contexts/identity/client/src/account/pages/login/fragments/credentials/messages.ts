import { defineMessages } from 'react-intl'

const metadata = { name: '@identity/login-fragment' }

export default defineMessages({
  signin: {
    id: `${metadata.name}.signin`,
    defaultMessage: 'Войти',
  },
  signup: {
    id: `${metadata.name}.signup`,
    defaultMessage: 'Зарегистрироваться',
  },
  login: {
    id: `${metadata.name}.login`,
    defaultMessage: 'Логин',
  },
  password: {
    id: `${metadata.name}.password`,
    defaultMessage: 'Пароль',
  },
  restore: {
    id: `${metadata.name}.restore`,
    defaultMessage: 'Восстановить',
  },
})

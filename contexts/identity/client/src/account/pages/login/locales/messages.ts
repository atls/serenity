import { defineMessages } from 'react-intl/server'

export default defineMessages({
  signin: {
    id: `@identity/login-fragment.signin`,
    defaultMessage: 'Войти',
  },
  signup: {
    id: `@identity/login-fragment.signup`,
    defaultMessage: 'Зарегистрироваться',
  },
  login: {
    id: `@identity/login-fragment.login`,
    defaultMessage: 'Логин',
  },
  password: {
    id: `@identity/login-fragment.password`,
    defaultMessage: 'Пароль',
  },
  restore: {
    id: `@identity/login-fragment.restore`,
    defaultMessage: 'Восстановить',
  },
  invalid: { id: 'account.login.invalid', defaultMessage: 'Проверьте логин и пароль' },
  description: {
    id: `@identity/login-page.description`,
    defaultMessage: 'Мы собрали лучших мастеров в одном месте',
  },
})

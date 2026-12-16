import { defineMessages } from 'react-intl/server'

export default defineMessages({
  signup: {
    id: `@identity/registration-fragment.signup`,
    defaultMessage: 'Зарегистрироваться',
  },
  email: {
    id: `@identity/registration-fragment.email`,
    defaultMessage: 'Ваша почта',
  },
  enterPassword: {
    id: `@identity/registration-fragment.enter_password`,
    defaultMessage: 'Введите пароль',
  },
  confirmPassword: {
    id: `@identity/registration-fragment.confirm_password`,
    defaultMessage: 'Подтвердите пароль',
  },
  createAccount: {
    id: `@identity/registration-fragment.create_account`,
    defaultMessage: 'Создать аккаунт',
  },
  passwordsDoNotMatch: {
    id: `@identity/registration-fragment.passwords_do_not_match`,
    defaultMessage: 'Пароли не совпадают',
  },
  description: {
    id: `@identity/registration-page.description`,
    defaultMessage: 'Мы собрали лучших мастеров в одном месте',
  },
})

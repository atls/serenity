import { defineMessages } from 'react-intl'
const scope = 'account.form'
export const messages = defineMessages({
  save: { id: `${scope}.save`, defaultMessage: 'Сохранить' },
  send: { id: `${scope}.send`, defaultMessage: 'Продолжить' },
  mailbox: { id: `${scope}.mailbox`, defaultMessage: 'Имя почтового ящика' },
  domain: { id: `${scope}.domain`, defaultMessage: 'Домен почты' },
  email: { id: `${scope}.email`, defaultMessage: 'Электронная почта' },
  login: { id: `${scope}.login`, defaultMessage: 'Войти' },
  identifier: { id: `${scope}.identifier`, defaultMessage: 'Логин' },
  password: { id: `${scope}.password`, defaultMessage: 'Пароль' },
  confirm: { id: `${scope}.confirm`, defaultMessage: 'Повторите пароль' },
  mismatch: { id: `${scope}.mismatch`, defaultMessage: 'Пароли не совпадают' },
  register: { id: `${scope}.register`, defaultMessage: 'Зарегистрироваться' },
  registered: { id: `${scope}.registered`, defaultMessage: 'Уже есть аккаунт? Войти' },
  create: { id: `${scope}.create`, defaultMessage: 'Создать аккаунт' },
  recovery: { id: `${scope}.recovery`, defaultMessage: 'Восстановить' },
  show: { id: `${scope}.show`, defaultMessage: 'Показать пароль' },
  hide: { id: `${scope}.hide`, defaultMessage: 'Скрыть пароль' },
  weak: { id: `${scope}.weak`, defaultMessage: 'Слабый пароль' },
  medium: { id: `${scope}.medium`, defaultMessage: 'Средний пароль' },
  strong: { id: `${scope}.strong`, defaultMessage: 'Надёжный пароль' },
})

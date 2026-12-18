import { defineMessages } from 'react-intl'

const scope = 'navigation'

export default defineMessages({
  register: { id: `${scope}.register`, defaultMessage: 'Зарегистрироваться' },
  catalog: {
    id: `${scope}.catalog`,
    defaultMessage: 'Каталог услуг',
  },
  specialists: {
    id: `${scope}.specialists`,
    defaultMessage: 'Специалисты',
  },
  orders: {
    id: `${scope}.orders`,
    defaultMessage: 'Заказы',
  },
  login: {
    id: `${scope}.login`,
    defaultMessage: 'Войти',
  },
  logout: {
    id: `${scope}.logout`,
    defaultMessage: 'Выйти',
  },
  portfolio: {
    id: `${scope}.portfolio`,
    defaultMessage: 'Портфолио',
  },
  settings: {
    id: `${scope}.settings`,
    defaultMessage: 'Настройки',
  },
  myProjects: {
    id: `${scope}.my_projects`,
    defaultMessage: 'Мои проекты',
  },
  newMyProjects: {
    id: `${scope}.new_my_projects`,
    defaultMessage: 'Создать проект',
  },
  myReplies: {
    id: `${scope}.my_replies`,
    defaultMessage: 'Мои отклики',
  },
})

import { defineMessages } from 'react-intl'

import metadata from '../../package.json' with { type: 'json' }

export default defineMessages({
  menu: { id: `${metadata.name}.menu`, defaultMessage: 'Меню' },
  catalog: {
    id: `${metadata.name}.catalog`,
    defaultMessage: 'Каталог услуг',
  },
  specialists: {
    id: `${metadata.name}.specialists`,
    defaultMessage: 'Специалисты',
  },
  orders: {
    id: `${metadata.name}.orders`,
    defaultMessage: 'Заказы',
  },
  login: {
    id: `${metadata.name}.login`,
    defaultMessage: 'Войти',
  },
  logout: {
    id: `${metadata.name}.logout`,
    defaultMessage: 'Выйти',
  },
  portfolio: {
    id: `${metadata.name}.portfolio`,
    defaultMessage: 'Портфолио',
  },
  subscription: {
    id: `${metadata.name}.subscription`,
    defaultMessage: 'Подписка',
  },
  settings: {
    id: `${metadata.name}.settings`,
    defaultMessage: 'Настройки',
  },
  myProjects: {
    id: `${metadata.name}.my_projects`,
    defaultMessage: 'Мои проекты',
  },
  newMyProjects: {
    id: `${metadata.name}.new_my_projects`,
    defaultMessage: 'Создать проект',
  },
  myReplies: {
    id: `${metadata.name}.my_replies`,
    defaultMessage: 'Мои отклики',
  },
})

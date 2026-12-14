import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  pro: {
    id: `${metadata.name}.pro`,
    defaultMessage: 'PRO',
  },
  specializes: {
    id: `${metadata.name}.specializes`,
    defaultMessage: 'Специализируется: ',
  },
  and: {
    id: `${metadata.name}.and`,
    defaultMessage: 'и',
  },
  rating: {
    id: `${metadata.name}.rating`,
    defaultMessage: 'Рейтинг',
  },
  reviewCount: {
    id: `${metadata.name}.review_count`,
    defaultMessage: 'Отзывов',
  },
  completedProjects: {
    id: `${metadata.name}.completed_projects`,
    defaultMessage: 'Выполнено проектов',
  },
  employees: {
    id: `${metadata.name}.employees`,
    defaultMessage: 'Сотрудников',
  },
  subscribe: {
    id: `${metadata.name}.subscribe`,
    defaultMessage: 'Подписаться',
  },
  contact: {
    id: `${metadata.name}.contact`,
    defaultMessage: 'Связаться',
  },
  contacts: {
    id: `${metadata.name}.contacts`,
    defaultMessage: 'Контакты',
  },
  phone: {
    id: `${metadata.name}.phone`,
    defaultMessage: 'Телефон:',
  },
  website: {
    id: `${metadata.name}.website`,
    defaultMessage: 'Сайт:',
  },
  address: {
    id: `${metadata.name}.address`,
    defaultMessage: 'Адрес:',
  },
  geography: {
    id: `${metadata.name}.geography`,
    defaultMessage: 'География работ',
  },
  additional: {
    id: `${metadata.name}.additional`,
    defaultMessage: 'Смежные специализации',
  },
  shortInfo: {
    id: `${metadata.name}.short_info`,
    defaultMessage: 'Краткая информация',
  },
  readMore: {
    id: `${metadata.name}.read_more`,
    defaultMessage: 'Читать полностью',
  },
  hide: {
    id: `${metadata.name}.hide`,
    defaultMessage: 'Скрыть',
  },
  portfolio: {
    id: `${metadata.name}.portfolio`,
    defaultMessage: 'Портфолио',
  },
  allWorks: {
    id: `${metadata.name}.all_works`,
    defaultMessage: 'Все работы',
  },
  reviews: {
    id: `${metadata.name}.reviews`,
    defaultMessage: 'Отзывы',
  },
})

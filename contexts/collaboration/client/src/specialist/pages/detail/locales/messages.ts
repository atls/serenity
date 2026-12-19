import { defineMessages } from 'react-intl/server'

const scope = 'specialist.details'

export default defineMessages({
  unknownAuthor: { id: 'specialist.details.unknownAuthor', defaultMessage: 'Автор недоступен' },
  pro: {
    id: `${scope}.pro`,
    defaultMessage: 'PRO',
  },
  specializes: {
    id: `${scope}.specializes`,
    defaultMessage: 'Специализируется: ',
  },
  and: {
    id: `${scope}.and`,
    defaultMessage: 'и',
  },
  rating: {
    id: `${scope}.rating`,
    defaultMessage: 'Рейтинг',
  },
  reviewCount: {
    id: `${scope}.review_count`,
    defaultMessage: 'Отзывов',
  },
  completedProjects: {
    id: `${scope}.completed_projects`,
    defaultMessage: 'Выполнено проектов',
  },
  employees: {
    id: `${scope}.employees`,
    defaultMessage: 'Сотрудников',
  },
  subscribe: {
    id: `${scope}.subscribe`,
    defaultMessage: 'Подписаться',
  },
  contact: {
    id: `${scope}.contact`,
    defaultMessage: 'Связаться',
  },
  contacts: {
    id: `${scope}.contacts`,
    defaultMessage: 'Контакты',
  },
  phone: {
    id: `${scope}.phone`,
    defaultMessage: 'Телефон:',
  },
  website: {
    id: `${scope}.website`,
    defaultMessage: 'Сайт:',
  },
  address: {
    id: `${scope}.address`,
    defaultMessage: 'Адрес:',
  },
  geography: {
    id: `${scope}.geography`,
    defaultMessage: 'География работ',
  },
  additional: {
    id: `${scope}.additional`,
    defaultMessage: 'Смежные специализации',
  },
  shortInfo: {
    id: `${scope}.short_info`,
    defaultMessage: 'Краткая информация',
  },
  readMore: {
    id: `${scope}.read_more`,
    defaultMessage: 'Читать полностью',
  },
  hide: {
    id: `${scope}.hide`,
    defaultMessage: 'Скрыть',
  },
  portfolio: {
    id: `${scope}.portfolio`,
    defaultMessage: 'Портфолио',
  },
  allWorks: {
    id: `${scope}.all_works`,
    defaultMessage: 'Все работы',
  },
  reviews: {
    id: `${scope}.reviews`,
    defaultMessage: 'Отзывы',
  },
})

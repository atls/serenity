import { defineMessages } from 'react-intl'

export default defineMessages({
  fallback: { id: 'specialist.fallback', defaultMessage: 'Специалист' },
  role: { id: 'specialist.role', defaultMessage: 'Исполнитель' },
  note: {
    id: 'specialist.note',
    defaultMessage: 'Вы можете уточнить стоимость и сроки в обсуждении заказа.',
  },
  empty: { id: 'specialist.empty', defaultMessage: 'Пока нет примеров работ' },
  less: { id: 'specialist.less', defaultMessage: 'Свернуть' },
  previous: { id: 'specialist.previous', defaultMessage: 'Предыдущее изображение' },
  next: { id: 'specialist.next', defaultMessage: 'Следующее изображение' },
  close: { id: 'specialist.close', defaultMessage: 'Закрыть' },
  noPhoto: { id: 'specialist.noPhoto', defaultMessage: 'Нет изображения' },
  completedProjects: {
    id: `@site/specialists-detail-fragment.completed_projects`,
    defaultMessage: 'Выполнено проектов',
  },
  employees: {
    id: `@site/specialists-detail-fragment.employees`,
    defaultMessage: 'Сотрудников',
  },
  contact: {
    id: `@site/specialists-detail-fragment.contact`,
    defaultMessage: 'Связаться',
  },
  additional: {
    id: `@site/specialists-detail-fragment.additional`,
    defaultMessage: 'Смежные специализации',
  },
  shortInfo: {
    id: `@site/specialists-detail-fragment.short_info`,
    defaultMessage: 'Краткая информация',
  },
  portfolio: {
    id: `@site/specialists-detail-fragment.portfolio`,
    defaultMessage: 'Портфолио',
  },
  allWorks: {
    id: `@site/specialists-detail-fragment.all_works`,
    defaultMessage: 'Все работы',
  },
})

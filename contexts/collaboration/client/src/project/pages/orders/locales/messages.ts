export const messages = {
  title: { id: 'cabinet.orders.title', defaultMessage: 'Мои проекты' },
  all: { id: 'cabinet.orders.all', defaultMessage: 'Все' },
  active: { id: 'cabinet.orders.active', defaultMessage: 'В работе' },
  completed: { id: 'cabinet.orders.completed', defaultMessage: 'Завершённые' },
  draft: { id: 'cabinet.orders.draft', defaultMessage: 'Черновик' },
  published: { id: 'cabinet.orders.published', defaultMessage: 'Опубликован' },
  performed: { id: 'cabinet.orders.performed', defaultMessage: 'В работе' },
  selected: { id: 'cabinet.orders.selected', defaultMessage: 'Ожидает ответа' },
  finished: { id: 'cabinet.orders.finished', defaultMessage: 'Завершён' },
  open: { id: 'cabinet.orders.open', defaultMessage: 'Открыть заказ' },
  edit: { id: 'cabinet.orders.edit', defaultMessage: 'Продолжить редактирование' },
  create: { id: 'cabinet.orders.create', defaultMessage: 'Создать проект' },
  description: {
    id: 'cabinet.orders.description',
    defaultMessage: 'Черновики, опубликованные и завершённые проекты заказчика.',
  },
  empty: { id: 'cabinet.orders.empty', defaultMessage: 'У вас пока нет проектов' },
  invitation: {
    id: 'cabinet.orders.invitation',
    defaultMessage: 'Создайте первый проект, чтобы получить предложения специалистов.',
  },
  emptyFilter: {
    id: 'cabinet.orders.emptyFilter',
    defaultMessage: 'В этом разделе пока нет проектов',
  },
  unavailable: { id: 'cabinet.orders.unavailable', defaultMessage: 'Не удалось загрузить проекты' },
  retry: { id: 'cabinet.orders.retry', defaultMessage: 'Повторить' },
  pages: { id: 'cabinet.orders.pages', defaultMessage: 'Страницы проектов' },
  filters: { id: 'cabinet.orders.filters', defaultMessage: 'Статус проекта' },
  page: { id: 'cabinet.orders.page', defaultMessage: 'Страница {number}' },
  range: { id: 'cabinet.orders.range', defaultMessage: '{start}–{end} из {total}' },
  budget: { id: 'cabinet.orders.budget', defaultMessage: '{budget, number} ATLS Coin' },
  replies: {
    id: 'cabinet.orders.replies',
    defaultMessage:
      '{count, plural, one {# отклик} few {# отклика} many {# откликов} other {# отклика}} · Выберите исполнителя',
  },
} as const

export const messages = {
  title: { id: 'cabinet.draft.title', defaultMessage: 'Создание проекта' },
  edit: { id: 'cabinet.draft.edit', defaultMessage: 'Редактирование проекта' },
  description: {
    id: 'cabinet.draft.description',
    defaultMessage: 'Опишите задачу и сохраните её в черновиках.',
  },
  category: { id: 'cabinet.draft.category', defaultMessage: 'Категория' },
  questions: { id: 'cabinet.draft.questions', defaultMessage: 'Ответьте на вопросы' },
  details: { id: 'cabinet.draft.details', defaultMessage: 'Личные данные' },
  note: {
    id: 'cabinet.draft.note',
    defaultMessage:
      'Заполните данные о проекте, чтобы специалисты могли предложить подходящие условия.',
  },
  publish: { id: 'cabinet.draft.publish', defaultMessage: 'Опубликовать заказ' },
  publishing: { id: 'cabinet.draft.publishing', defaultMessage: 'Публикуем…' },
  published: { id: 'cabinet.draft.published', defaultMessage: 'Заказ опубликован' },
  myOrders: { id: 'cabinet.draft.myOrders', defaultMessage: 'Мои проекты' },
  open: { id: 'cabinet.draft.open', defaultMessage: 'Открыть заказ' },
  unsaved: {
    id: 'cabinet.draft.unsaved',
    defaultMessage: 'Перед публикацией сохраните изменения.',
  },
  publishError: {
    id: 'cabinet.draft.publishError',
    defaultMessage:
      'Не удалось подтвердить публикацию. Проверьте данные заказа и повторите попытку.',
  },
  save: { id: 'cabinet.draft.save', defaultMessage: 'Сохранить черновик' },
  saved: { id: 'cabinet.draft.saved', defaultMessage: 'Черновик сохранён' },
  pending: { id: 'cabinet.draft.pending', defaultMessage: 'Сохраняем…' },
  error: {
    id: 'cabinet.draft.error',
    defaultMessage: 'Не удалось сохранить черновик. Проверьте данные и повторите попытку.',
  },
  invalid: {
    id: 'cabinet.draft.invalid',
    defaultMessage: 'Выберите услугу, укажите название проекта, адрес и неотрицательный бюджет.',
  },
  image: { id: 'cabinet.draft.image', defaultMessage: 'Добавить фото' },
  badImage: {
    id: 'cabinet.draft.badImage',
    defaultMessage: 'Выберите изображения PNG, JPEG или WebP.',
  },
  empty: {
    id: 'cabinet.draft.empty',
    defaultMessage: 'Нет доступных услуг. Обновите страницу позднее.',
  },
  service: { id: 'cabinet.draft.service', defaultMessage: 'Услуга' },
  group: { id: 'cabinet.draft.group', defaultMessage: 'Раздел' },
  name: { id: 'cabinet.draft.name', defaultMessage: 'Название проекта' },
  comment: { id: 'cabinet.draft.comment', defaultMessage: 'Комментарий:' },
  address: { id: 'cabinet.draft.address', defaultMessage: 'Адрес объекта' },
  when: { id: 'cabinet.draft.when', defaultMessage: 'Когда приступить к работе?' },
  soon: { id: 'cabinet.draft.soon', defaultMessage: 'Скоро' },
  budget: { id: 'cabinet.draft.budget', defaultMessage: 'Мой бюджет' },
  contact: { id: 'cabinet.draft.contact', defaultMessage: 'Ваше имя, фамилия' },
  phone: { id: 'cabinet.draft.phone', defaultMessage: 'Номер телефона' },
  business: {
    id: 'cabinet.draft.business',
    defaultMessage: 'Хочу получать предложения только от юридических лиц и ИП',
  },
  profile: { id: 'cabinet.draft.profile', defaultMessage: 'Изменить данные профиля' },
  choose: { id: 'cabinet.draft.choose', defaultMessage: 'Выбрать' },
  readOnly: {
    id: 'cabinet.draft.readOnly',
    defaultMessage: 'Категорию сохранённого проекта изменить нельзя.',
  },
} as const

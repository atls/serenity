import { defineMessages } from 'react-intl'

const scope = 'project.reply'

export default defineMessages({
  unknownAuthor: { id: 'project.reply.unknownAuthor', defaultMessage: 'Автор недоступен' },
  replyFailed: {
    id: 'project.reply.failed',
    defaultMessage: 'Не удалось отправить отклик. Проверьте сообщение и повторите попытку.',
  },
  commentFailed: {
    id: 'project.reply.comment.failed',
    defaultMessage: 'Не удалось отправить сообщение. Попробуйте ещё раз.',
  },
  statusFailed: {
    id: 'project.reply.status.failed',
    defaultMessage: 'Не удалось изменить статус отклика.',
  },
  selection: { id: 'project.selection.title', defaultMessage: 'Выбор исполнителя' },
  selectionFailed: {
    id: 'project.selection.failed',
    defaultMessage: 'Не удалось назначить исполнителя. Попробуйте ещё раз.',
  },
  cancel: { id: 'project.selection.cancel', defaultMessage: 'Отмена' },
  assign: { id: 'project.selection.assign', defaultMessage: 'Назначить исполнителем' },
  yourResponse: {
    id: `${scope}.your_response`,
    defaultMessage: 'Ваш отклик',
  },
  response: {
    id: `${scope}.response`,
    defaultMessage: 'Отклик на заказ',
  },
  responses: {
    id: `${scope}.responses`,
    defaultMessage: 'Отклики',
  },
  messagePlaceholder: {
    id: `${scope}.message_placeholder`,
    defaultMessage: 'Введите ваше сообщение',
  },
  respondButton: {
    id: `${scope}.respond_button`,
    defaultMessage: 'Откликнуться',
  },
  registration: {
    id: `${scope}.registration`,
    defaultMessage: 'Войдите или зарегистрируйтесь как исполнитель, чтобы предложить свои условия.',
  },
  registrationButton: {
    id: `${scope}.registration_button`,
    defaultMessage: 'Зарегистрироваться',
  },
  loginButton: {
    id: `${scope}.login_button`,
    defaultMessage: 'Войти',
  },
  commentPlaceholder: {
    id: `${scope}.comment_placeholder`,
    defaultMessage: 'Написать сообщение',
  },
  allResponsesSidebar: {
    id: `${scope}.all_responses_sidebar`,
    defaultMessage: 'Все отклики',
  },
  newResponsesSidebar: {
    id: `${scope}.new_responses_sidebar`,
    defaultMessage: 'Новые',
  },
  candidatesSidebar: {
    id: `${scope}.candidates_sidebar`,
    defaultMessage: 'Кандидаты',
  },
  deniedSidebar: {
    id: `${scope}.denied_sidebar`,
    defaultMessage: 'Отказано',
  },
  newRequest: {
    id: `${scope}.new_request`,
    defaultMessage: 'Новая заявка',
  },
  choose: {
    id: `${scope}.choose`,
    defaultMessage: 'Принять',
  },
  deny: {
    id: `${scope}.deny`,
    defaultMessage: 'Отказать',
  },
  chosen: {
    id: `${scope}.chosen`,
    defaultMessage: 'Принят',
  },
  denied: {
    id: `${scope}.denied`,
    defaultMessage: 'Отказано',
  },
  candidate: {
    id: `${scope}.candidate`,
    defaultMessage: 'Кандидат',
  },
  projectOffer: {
    id: `${scope}.project_offer`,
    defaultMessage:
      ' предлагает вам персональный проект. Ознакомьтесь с условиями и подтвердите свои намерения участвовать в этом проекте.',
  },
  projectReject: {
    id: `${scope}.project_reject`,
    defaultMessage: 'Отказаться',
  },
  projectAccept: {
    id: `${scope}.project_accept`,
    defaultMessage: 'Начать сотрудничество',
  },
})

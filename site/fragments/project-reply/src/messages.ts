import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  yourResponse: {
    id: `${metadata.name}.your_response`,
    defaultMessage: 'Ваш отклик',
  },
  response: {
    id: `${metadata.name}.response`,
    defaultMessage: 'Отклик',
  },
  responses: {
    id: `${metadata.name}.responses`,
    defaultMessage: 'Отклики',
  },
  messagePlaceholder: {
    id: `${metadata.name}.message_placeholder`,
    defaultMessage: 'Введите ваше сообщение',
  },
  respondButton: {
    id: `${metadata.name}.respond_button`,
    defaultMessage: 'Откликнуться',
  },
  registration: {
    id: `${metadata.name}.registration`,
    defaultMessage:
      'Чтобы откликнуться на этот проект, вам необходимо зарегистрироваться на сервисе как исполнитель. Вы можете сделать это прямо сейчас:',
  },
  registrationButton: {
    id: `${metadata.name}.registration_button`,
    defaultMessage: 'Зарегистрировать аккаунт',
  },
  loginButton: {
    id: `${metadata.name}.login_button`,
    defaultMessage: 'Войти',
  },
  commentPlaceholder: {
    id: `${metadata.name}.comment_placeholder`,
    defaultMessage: 'Написать сообщение',
  },
  allResponsesSidebar: {
    id: `${metadata.name}.all_responses_sidebar`,
    defaultMessage: 'Все отклики',
  },
  newResponsesSidebar: {
    id: `${metadata.name}.new_responses_sidebar`,
    defaultMessage: 'Новые',
  },
  candidatesSidebar: {
    id: `${metadata.name}.candidates_sidebar`,
    defaultMessage: 'Кандидаты',
  },
  deniedSidebar: {
    id: `${metadata.name}.denied_sidebar`,
    defaultMessage: 'Отказано',
  },
  newRequest: {
    id: `${metadata.name}.new_request`,
    defaultMessage: 'Новая заявка',
  },
  choose: {
    id: `${metadata.name}.choose`,
    defaultMessage: 'Принять',
  },
  deny: {
    id: `${metadata.name}.deny`,
    defaultMessage: 'Отказать',
  },
  chosen: {
    id: `${metadata.name}.chosen`,
    defaultMessage: 'Принят',
  },
  denied: {
    id: `${metadata.name}.denied`,
    defaultMessage: 'Отказано',
  },
  candidate: {
    id: `${metadata.name}.candidate`,
    defaultMessage: 'Кандидат',
  },
  projectOffer: {
    id: `${metadata.name}.project_offer`,
    defaultMessage:
      ' предлагает вам персональный проект. Ознакомьтесь с условиями и подтвердите свои намерения участвовать в этом проекте.',
  },
  projectReject: {
    id: `${metadata.name}.project_reject`,
    defaultMessage: 'Отказаться',
  },
  projectAccept: {
    id: `${metadata.name}.project_accept`,
    defaultMessage: 'Начать сотрудничество',
  },
})

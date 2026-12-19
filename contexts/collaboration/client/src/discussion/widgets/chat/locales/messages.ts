import { defineMessages } from 'react-intl'

const scope = 'chat'

export default defineMessages({
  unread: { id: 'chat.unread', defaultMessage: 'Новые сообщения' },
  close: { id: 'chat.close', defaultMessage: 'Закрыть' },
  failed: {
    id: 'chat.send.failed',
    defaultMessage: 'Не удалось отправить сообщение. Попробуйте ещё раз.',
  },
  send: { id: 'chat.send', defaultMessage: 'Отправить' },
  participant: { id: 'chat.participant', defaultMessage: 'Собеседник' },
  title: {
    id: `${scope}.title`,
    defaultMessage: 'Диалоги',
  },
  inputPlaceholder: {
    id: `${scope}.inputPlaceholder`,
    defaultMessage: 'Напишите сообщение…',
  },
})

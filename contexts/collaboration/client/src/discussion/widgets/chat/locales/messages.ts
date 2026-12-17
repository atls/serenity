import { defineMessages } from 'react-intl'

const scope = 'chat'

export default defineMessages({
  title: {
    id: `${scope}.title`,
    defaultMessage: 'Диалоги',
  },
  inputPlaceholder: {
    id: `${scope}.inputPlaceholder`,
    defaultMessage: 'Напишите сообщение…',
  },
})

import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  title: {
    id: `${metadata.name}.title`,
    defaultMessage: 'Диалоги',
  },
  inputPlaceholder: {
    id: `${metadata.name}.inputPlaceholder`,
    defaultMessage: 'Напишите сообщение…',
  },
})

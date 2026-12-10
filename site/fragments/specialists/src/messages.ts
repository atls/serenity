import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  specialists: {
    id: `${metadata.name}.specialists`,
    defaultMessage: 'Специалисты',
  },
  contact: {
    id: `${metadata.name}.contact`,
    defaultMessage: 'Связаться',
  },
  search: {
    id: `${metadata.name}.search`,
    defaultMessage: 'Поиск специалиста',
  },
})

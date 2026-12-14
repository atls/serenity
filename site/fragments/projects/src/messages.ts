import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  orders: {
    id: `${metadata.name}.orders`,
    defaultMessage: 'Заказы',
  },
  search: {
    id: `${metadata.name}.search`,
    defaultMessage: 'Поиск заказов',
  },
})

import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  title: {
    id: `${metadata.name}.title`,
    defaultMessage: 'Splato',
  },

  description: {
    id: `${metadata.name}.description`,
    defaultMessage: 'Мы собрали лучших мастеров в одном месте',
  },
  filterTitle: {
    id: `${metadata.name}.filter_title`,
    defaultMessage: 'Специализации',
  },
})

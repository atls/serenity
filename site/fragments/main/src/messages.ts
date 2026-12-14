import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  collected: {
    id: `${metadata.name}.collected`,
    defaultMessage: 'Мы собрали лучших мастеров в одном месте',
  },
  looking: {
    id: `${metadata.name}.looking`,
    defaultMessage: 'Что или кого вы ищете?',
  },
  matches: {
    id: `${metadata.name}.matches`,
    defaultMessage: 'Совпадения',
  },
})

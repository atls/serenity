import { defineMessages } from 'react-intl'

const scope = 'home.search'

export default defineMessages({
  collected: {
    id: `${scope}.collected`,
    defaultMessage: 'Мы собрали лучших мастеров в одном месте',
  },
  looking: {
    id: `${scope}.looking`,
    defaultMessage: 'Что или кого вы ищете?',
  },
  matches: {
    id: `${scope}.matches`,
    defaultMessage: 'Совпадения',
  },
})

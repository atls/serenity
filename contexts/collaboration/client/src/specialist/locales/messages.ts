import { defineMessage } from 'react-intl'

const scope = 'specialist.results'

export default {
  specialists: {
    id: `${scope}.specialists`,
    defaultMessage: 'Специалисты',
  },
  profile: defineMessage<{ name: string }>({
    id: 'specialist.results.profile',
    defaultMessage: 'Профиль: {name}',
  }),
  write: defineMessage<{ name: string }>({
    id: 'specialist.results.write',
    defaultMessage: 'Написать: {name}',
  }),
  unavailable: {
    id: 'specialist.results.unavailable',
    defaultMessage: 'Переписка недоступна для текущего профиля',
  },
  contact: {
    id: `${scope}.contact`,
    defaultMessage: 'Связаться',
  },
  search: {
    id: `${scope}.search`,
    defaultMessage: 'Поиск специалиста',
  },
}

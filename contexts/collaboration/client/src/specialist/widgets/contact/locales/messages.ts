import { defineMessage } from 'react-intl'

export default {
  write: defineMessage<{ name: string }>({
    id: 'specialist.results.write',
    defaultMessage: 'Написать: {name}',
  }),
  unavailable: defineMessage({
    id: 'specialist.results.unavailable',
    defaultMessage: 'Переписка недоступна для текущего профиля',
  }),
  contact: defineMessage({
    id: 'specialist.results.contact',
    defaultMessage: 'Связаться',
  }),
}

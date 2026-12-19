import { defineMessage } from 'react-intl/server'

export const profile = defineMessage<{ name: string }>({
  id: 'specialist.results.profile',
  defaultMessage: 'Профиль: {name}',
})

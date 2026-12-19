import { defineMessages } from 'react-intl/server'

const scope = 'project.customer'

export default defineMessages({
  customer: { id: 'project.customer.role', defaultMessage: 'Заказчик' },
  completeProjects: {
    id: `${scope}.complete_projects`,
    defaultMessage: 'Завершенных проектов',
  },
  openProjects: {
    id: `${scope}.open_projects`,
    defaultMessage: 'Открытых проектов',
  },
  activity: {
    id: `${scope}.activity`,
    defaultMessage: 'Активность',
  },
})

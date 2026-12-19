import { defineMessages } from 'react-intl/server'

const scope = 'project.details'

export default defineMessages({
  budget: { id: 'project.details.budget', defaultMessage: 'Бюджет' },
  legal: { id: 'project.details.legal', defaultMessage: 'Только для юридических лиц' },
  info: {
    id: `${scope}.info`,
    defaultMessage: 'Информация о проекте',
  },
  beginningOfWork: {
    id: `${scope}.beginning_of_work`,
    defaultMessage: 'Когда приступить к работе?',
  },
  beginningOfWorkSoon: {
    id: `${scope}.beginning_of_work_soon`,
    defaultMessage: 'Скоро',
  },
})

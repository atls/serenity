import { defineMessages } from 'react-intl'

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
  address: {
    id: `${scope}.address`,
    defaultMessage: 'Адрес объекта',
  },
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

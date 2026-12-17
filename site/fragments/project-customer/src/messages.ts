import { defineMessages } from 'react-intl'

const scope = 'project.customer'

export default defineMessages({
  info: {
    id: `${scope}.info`,
    defaultMessage: 'Информация о проекте:',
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

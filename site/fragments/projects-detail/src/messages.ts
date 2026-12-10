import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  info: {
    id: `${metadata.name}.info`,
    defaultMessage: 'Информация о проекте:',
  },
  beginningOfWork: {
    id: `${metadata.name}.beginning_of_work`,
    defaultMessage: 'Когда приступить к работе?',
  },
  beginningOfWorkSoon: {
    id: `${metadata.name}.beginning_of_work_soon`,
    defaultMessage: 'Скоро',
  },
  address: {
    id: `${metadata.name}.address`,
    defaultMessage: 'Адрес объекта',
  },
  completeProjects: {
    id: `${metadata.name}.complete_projects`,
    defaultMessage: 'Завершенных проектов',
  },
  openProjects: {
    id: `${metadata.name}.open_projects`,
    defaultMessage: 'Открытых проектов',
  },
  activity: {
    id: `${metadata.name}.activity`,
    defaultMessage: 'Активность',
  },
})

import type { ProjectsQuery } from '@serenity/api/serenity/public'
import type { IntlShape }     from 'react-intl'

import { budget }             from '../../budget.js'
import { answers }            from '../../worksheet/index.js'
import messages               from './locales/messages.js'
export function detailsFor(
  project: ProjectsQuery['projects']['rows'][number] | undefined,
  intl: IntlShape
) {
  const date = project?.beginningOfWork
  const rows = answers(project?.worksheet, (message) => intl.formatMessage(message))
  if (date)
    rows.push({
      key: 'start',
      title: intl.formatMessage(messages.beginningOfWork),
      text: date === 'soon' ? intl.formatMessage(messages.beginningOfWorkSoon) : date,
    })
  rows.push({
    key: 'budget',
    title: intl.formatMessage(messages.budget),
    text: budget(intl, project?.budget ?? 0),
  })
  return rows
}

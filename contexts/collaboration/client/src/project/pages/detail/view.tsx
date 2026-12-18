import type { ProjectsQuery } from '@serenity/api/serenity/public'
import type { IntlShape }     from 'react-intl'

import React                  from 'react'

import { Box }                from '@serenity/ui/layout'
import { Section }            from '@serenity/ui/layout'
import { Text }               from '@serenity/ui/text'
import { Title }              from '@serenity/ui/text'
import { Condition }          from '@ui/condition'
import { Image }              from '@ui/image'
import { title }              from '@serenity/ui/layout'
import { panel }              from '@serenity/ui/layout'

import { Worksheet }          from '../../widgets/worksheet/index.js'
import { budget }             from '../../budget.js'
import { labels }             from '../../locales/summary.js'
import { details }            from './styles.css.js'
import { summary }            from './styles.css.js'
import { description }        from './styles.css.js'
import { subtitle }           from './styles.css.js'
import { pictures }           from './styles.css.js'
import { image }              from './styles.css.js'
import summaryMessages        from '../../locales/summary.js'
import messages               from './locales/messages.js'

type Project = ProjectsQuery['projects']['rows'][number]
export function ProjectsDetail({ intl, project }: { intl: IntlShape; project?: Project }) {
  const state = project?.status
  const date = project?.beginningOfWork
  const count = project?.replyCount ?? 0
  return (
    <Section className={`${panel} ${details}`}>
      <Title className={title}>{project?.name}</Title>
      <Box className={summary}>
        <Text>{project?.address.formatted}</Text>
        <Text>{project?.category.name}</Text>
        <Text>
          {intl.formatNumber(count)} {intl.formatMessage(summaryMessages.replyCount, { count })}
        </Text>
        {state && Object.hasOwn(labels, state) && (
          <Text>{intl.formatMessage(labels[state as keyof typeof labels])}</Text>
        )}
        {project?.views !== undefined && (
          <Text>
            {intl.formatNumber(project.views)}{' '}
            {intl.formatMessage(summaryMessages.views, { count: project.views })}
          </Text>
        )}
        {project?.publicationDate && <Text>{intl.formatDate(project.publicationDate)}</Text>}
      </Box>
      <Text className={description}>{project?.description}</Text>
      <Text className={subtitle}>{intl.formatMessage(messages.info)}</Text>
      <Worksheet
        intl={intl}
        value={project?.worksheet}
        extra={[
          {
            key: 'start',
            title: intl.formatMessage(messages.beginningOfWork),
            text: date === 'soon' ? intl.formatMessage(messages.beginningOfWorkSoon) : (date ?? ''),
          },
          {
            key: 'budget',
            title: intl.formatMessage(messages.budget),
            text: budget(intl, project?.budget ?? 0),
          },
        ]}
      />
      <Condition match={Boolean(project?.legalEntitiesOnly)}>
        <Text>{intl.formatMessage(messages.legal)}</Text>
      </Condition>
      {Boolean(project?.photos.length) && (
        <Box className={pictures}>
          {project?.photos.map((photo) => (
            <Image key={photo.id} className={image} alt={project.name} src={photo.url} />
          ))}
        </Box>
      )}
    </Section>
  )
}

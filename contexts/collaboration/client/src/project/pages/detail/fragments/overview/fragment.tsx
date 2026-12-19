import type { ProjectsQuery } from '@serenity/api/serenity/public'

import { useIntl }            from 'react-intl'
import React                  from 'react'

import { Gallery }            from '@serenity/ui/gallery'
import { Box }                from '@serenity/ui/layout'
import { Section }            from '@serenity/ui/layout'
import { Grid }               from '@serenity/ui/layout'
import { Text }               from '@serenity/ui/text'
import { Title }              from '@serenity/ui/text'
import { Condition }          from '@ui/condition'
import { title }              from '@serenity/ui/layout'
import { panel }              from '@serenity/ui/layout'

import { budget }             from '../../../../budget.js'
import { labels }             from '../../../../locales/summary.js'
import { facts }              from './styles.css.js'
import { details }            from './styles.css.js'
import { summary }            from './styles.css.js'
import { description }        from './styles.css.js'
import { subtitle }           from './styles.css.js'
import summaryMessages        from '../../../../locales/summary.js'
import messages               from '../../locales/messages.js'

type Project = ProjectsQuery['projects']['rows'][number]
export function Overview({ project }: { project: Project }) {
  const intl = useIntl()
  const state = project.status
  const count = project.replyCount
  const label = Object.hasOwn(labels, state) ? labels[state as keyof typeof labels] : undefined
  return (
    <Section className={`${panel} ${details}`}>
      <Title className={title}>{project.name}</Title>
      <Box className={summary}>
        <Text>{project.address.formatted}</Text>
        <Text>{project.category.name}</Text>
        <Text>
          {intl.formatNumber(count)} {intl.formatMessage(summaryMessages.replyCount, { count })}
        </Text>
        <Condition value={label}>
          {(message) => <Text>{intl.formatMessage(message)}</Text>}
        </Condition>
        <Text>
          {intl.formatNumber(project.views)}{' '}
          {intl.formatMessage(summaryMessages.views, { count: project.views })}
        </Text>
        <Condition value={project.publicationDate}>
          {(date) => <Text>{intl.formatDate(date)}</Text>}
        </Condition>
      </Box>
      <Text className={description}>{project.description}</Text>
      <Text className={subtitle}>{intl.formatMessage(messages.info)}</Text>
      <Grid className={facts}>
        <Condition match={Boolean(project.beginningOfWork)}>
          <Text>{intl.formatMessage(messages.beginningOfWork)}</Text>
          <Text>
            {project.beginningOfWork === 'soon'
              ? intl.formatMessage(messages.beginningOfWorkSoon)
              : project.beginningOfWork}
          </Text>
        </Condition>
        <Text>{intl.formatMessage(messages.budget)}</Text>
        <Text>{budget(intl, project.budget)}</Text>
      </Grid>
      <Condition match={Boolean(project.legalEntitiesOnly)}>
        <Text>{intl.formatMessage(messages.legal)}</Text>
      </Condition>
      <Gallery photos={project.photos.map((photo) => ({ ...photo, name: project.name }))} />
    </Section>
  )
}

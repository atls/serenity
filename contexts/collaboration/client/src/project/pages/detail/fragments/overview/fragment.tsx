import type { ProjectsQuery } from '@serenity/api/serenity/public'

import { useIntl }            from 'react-intl'
import React                  from 'react'

import { Box }                from '@serenity/ui/layout'
import { Section }            from '@serenity/ui/layout'
import { Grid }               from '@serenity/ui/layout'
import { Text }               from '@serenity/ui/text'
import { Title }              from '@serenity/ui/text'
import { Condition }          from '@ui/condition'
import { Image }              from '@ui/image'
import { title }              from '@serenity/ui/layout'
import { panel }              from '@serenity/ui/layout'

import { budget }             from '../../../../budget.js'
import { labels }             from '../../../../locales/summary.js'
import { facts }              from './styles.css.js'
import { details }            from './styles.css.js'
import { summary }            from './styles.css.js'
import { description }        from './styles.css.js'
import { subtitle }           from './styles.css.js'
import { pictures }           from './styles.css.js'
import { image }              from './styles.css.js'
import summaryMessages        from '../../../../locales/summary.js'
import messages               from '../../locales/messages.js'

type Project = ProjectsQuery['projects']['rows'][number]
export function Overview({ project }: { project: Project }) {
  const intl = useIntl()
  const state = project.status
  const count = project.replyCount
  return (
    <Section className={`${panel} ${details}`}>
      <Title className={title}>{project.name}</Title>
      <Box className={summary}>
        <Text>{project.address.formatted}</Text>
        <Text>{project.category.name}</Text>
        <Text>
          {intl.formatNumber(count)} {intl.formatMessage(summaryMessages.replyCount, { count })}
        </Text>
        {Object.hasOwn(labels, state) && (
          <Text>{intl.formatMessage(labels[state as keyof typeof labels])}</Text>
        )}
        <Text>
          {intl.formatNumber(project.views)}{' '}
          {intl.formatMessage(summaryMessages.views, { count: project.views })}
        </Text>
        {project.publicationDate && <Text>{intl.formatDate(project.publicationDate)}</Text>}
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
      {Boolean(project.photos.length) && (
        <Box className={pictures}>
          {project.photos.map((photo) => (
            <Image key={photo.id} className={image} alt={project.name} src={photo.url} />
          ))}
        </Box>
      )}
    </Section>
  )
}

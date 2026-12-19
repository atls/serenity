import type { ProjectsQuery } from '@serenity/api/serenity/public'

import { useIntl }            from 'react-intl'
import React                  from 'react'

import { Box }                from '@serenity/ui/layout'
import { Section }            from '@serenity/ui/layout'
import { Portrait }           from '@serenity/ui/portrait'
import { Text }               from '@serenity/ui/text'
import { Condition }          from '@ui/condition'
import { displayName }        from '@collaboration/client/specialist/name'
import { panel }              from '@serenity/ui/layout'
import { identity }           from '@serenity/ui/layout'
import { caption }            from '@serenity/ui/layout'

import { stats }              from './styles.css.js'
import { person }             from './styles.css.js'
import messages               from './locales/messages.js'
export function Customer({ owner }: { owner: ProjectsQuery['projects']['rows'][number]['owner'] }) {
  const intl = useIntl()
  const name = displayName(owner)
  return (
    <Section flexDirection='column' className={panel}>
      <Box className={identity}>
        <Portrait name={name} url={owner.profile?.photo?.url} />
        <Box flexDirection='column'>
          <Text className={person}>{name}</Text>
          <Text className={caption}>{intl.formatMessage(messages.customer)}</Text>
        </Box>
      </Box>
      <Box className={stats} flexDirection='column'>
        <Text>{owner.profile?.address?.formatted}</Text>
        <Text>
          {intl.formatMessage(messages.completeProjects)}: {owner.member.completedProjects}
        </Text>
        <Text>
          {intl.formatMessage(messages.openProjects)}: {owner.member.openProjects}
        </Text>
        <Condition value={owner.activity?.last}>
          {(last) => (
            <Text>
              {intl.formatMessage(messages.activity)}: {intl.formatDate(last)}
            </Text>
          )}
        </Condition>
      </Box>
    </Section>
  )
}

import type { Specialist } from '../../interfaces/detail.js'

import { useIntl }         from 'react-intl'
import React               from 'react'

import { Box }             from '@serenity/ui/layout'
import { Section }         from '@serenity/ui/layout'
import { Portrait }        from '@serenity/ui/portrait'
import { Text }            from '@serenity/ui/text'
import { Title }           from '@serenity/ui/text'
import { Condition }       from '@ui/condition'
import { displayName }     from '@collaboration/client/specialist/name'
import { spacing }         from '@serenity/theme/tokens'
import { title }           from '@serenity/ui/layout'
import { heading }         from '@serenity/ui/layout'
import { caption }         from '@serenity/ui/layout'

import { Contact }         from '../../../../widgets/contact/index.js'
import { surface }         from '../../styles.css.js'
import { width }           from '../../styles.css.js'
import { header }          from '../../styles.css.js'
import { stats }           from '../../styles.css.js'
import labels              from '../../../../locales/messages.js'
import messages            from '../../locales/messages.js'
export function Summary({ item, loginUrl }: { item?: Specialist; loginUrl?: string }) {
  const intl = useIntl()
  const name = displayName(item ?? {}) || intl.formatMessage(labels.unnamed)
  const person = item?.profile
  const avatar = person?.photo?.url
  return (
    <>
      <Box className={surface}>
        <Section className={`${width} ${header}`}>
          <Box flexDirection='column' style={{ gap: spacing.g16 }}>
            <Title className={title}>{name}</Title>
            <Text>
              {intl.formatList(item?.specialisation?.main?.map((entry) => entry.name) ?? [], {
                type: 'unit',
              })}
            </Text>
          </Box>
          <Portrait name={name} url={avatar} size={112} />
        </Section>
      </Box>
      <Section flexDirection='column' className={width}>
        <Box className={stats}>
          <Text>{person?.address?.formatted}</Text>
          <Box flexDirection='column'>
            <Text className={caption}>{intl.formatMessage(messages.completedProjects)}</Text>
            <Text className={heading}>{item?.completedProjects}</Text>
          </Box>
          <Condition value={item?.interaction?.numberOfEmployees}>
            {(count) => (
              <Box flexDirection='column'>
                <Text className={caption}>{intl.formatMessage(messages.employees)}</Text>
                <Text className={heading}>{count}</Text>
              </Box>
            )}
          </Condition>
          <Condition value={item?.profile ? item : null}>
            {(specialist) => (
              <Contact id={specialist.id} name={name} photo={avatar} href={loginUrl} />
            )}
          </Condition>
        </Box>
      </Section>
    </>
  )
}

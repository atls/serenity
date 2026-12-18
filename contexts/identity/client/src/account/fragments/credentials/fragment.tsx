'use client'

import type { ComponentProps }    from 'react'
import type { MessageDescriptor } from 'react-intl'

import { Login }                  from '@ory/elements-react/theme'
import { Registration }           from '@ory/elements-react/theme'
import { Recovery }               from '@ory/elements-react/theme'
import { Settings }               from '@ory/elements-react/theme'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { Box }                    from '@serenity/ui/layout'
import { Section }                from '@serenity/ui/layout'
import { Link }                   from '@serenity/ui/link'
import { Title }                  from '@serenity/ui/text'
import { Condition }              from '@ui/condition'
import { card }                   from '@serenity/ui/access'
import { heading }                from '@serenity/ui/access'
import { badge }                  from '@serenity/ui/access'

import { Destinations }           from './navigation.js'
import { components }             from './components.js'
import { messages }               from './locales/messages.js'
import { navigation }             from './navigation.js'
import { alternate }              from './styles.css.js'
import { fields }                 from './styles.css.js'

interface Flows {
  login: typeof Login
  registration: typeof Registration
  recovery: typeof Recovery
  settings: typeof Settings
}
export type CredentialsProps<K extends keyof Flows> = Pick<
  ComponentProps<Flows[K]>,
  'config' | 'flow'
> & { returnTo?: string }
type Props = {
  [K in keyof Flows]: CredentialsProps<K> & { kind: K; title: MessageDescriptor }
}[keyof Flows]

function Form({ kind, config, flow }: Props) {
  switch (kind) {
    case 'login':
      return <Login config={config} flow={flow} components={components} />
    case 'registration':
      return <Registration config={config} flow={flow} components={components} />
    case 'recovery':
      return <Recovery config={config} flow={flow} components={components} />
    default:
      return <Settings config={config} flow={flow} components={components} />
  }
}
export function Credentials(props: Props) {
  const { kind, title, returnTo } = props
  const intl = useIntl()
  const paths = navigation(kind, returnTo)
  return (
    <Destinations.Provider value={paths}>
      <Section className={card} flexDirection='column'>
        <Condition match={kind === 'login'}>
          <Box aria-hidden className={badge} />
        </Condition>
        <Title className={heading}>
          {kind === 'login' ? intl.formatMessage(messages.login) : intl.formatMessage(title)}
        </Title>
        <Box display='block' className={fields}>
          <Form {...props} />
        </Box>
        <Condition match={kind === 'registration' || kind === 'recovery'}>
          <Box display='block' className={alternate}>
            <Link href={paths.login}>
              {intl.formatMessage(kind === 'registration' ? messages.registered : messages.login)}
            </Link>
          </Box>
        </Condition>
      </Section>
    </Destinations.Provider>
  )
}

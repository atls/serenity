import { useIntl }   from 'react-intl'
import React         from 'react'

import { Section }   from '@serenity/ui/layout'
import { Box }       from '@serenity/ui/layout'
import { Link }      from '@serenity/ui/link'
import { Text }      from '@serenity/ui/text'
import { Condition } from '@ui/condition'
import { action }    from '@serenity/ui/layout'
import { heading }   from '@serenity/ui/layout'

import { call }      from './styles.css.js'
import { choices }   from './styles.css.js'
import messages      from './locales/messages.js'
export function Invitation({ login, registration }: { login?: string; registration?: string }) {
  const intl = useIntl()
  return (
    <Section className={call}>
      <Text className={heading}>{intl.formatMessage(messages.response)}</Text>
      <Text>{intl.formatMessage(messages.registration)}</Text>
      <Box className={choices}>
        <Condition value={login}>
          {(href) => (
            <Link className={action} action='primary' href={href} variant='standalone'>
              {intl.formatMessage(messages.loginButton)}
            </Link>
          )}
        </Condition>
        <Condition value={registration}>
          {(href) => <Link href={href}>{intl.formatMessage(messages.registrationButton)}</Link>}
        </Condition>
      </Box>
    </Section>
  )
}

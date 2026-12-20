import type { OryNodeButtonProps } from '@ory/elements-react'

import { useContext }              from 'react'
import { useIntl }                 from 'react-intl'
import React                       from 'react'

import { Button }                  from '@serenity/ui/button'
import { Box }                     from '@serenity/ui/layout'
import { Link }                    from '@serenity/ui/link'
import { Condition }               from '@ui/condition'

import { Destinations }            from './navigation.js'
import { messages }                from './locales/messages.js'
import { actions }                 from './styles.css.js'
import { outline }                 from './styles.css.js'
import { primary }                 from './styles.css.js'
export function Submit({ buttonProps, isSubmitting }: OryNodeButtonProps) {
  const intl = useIntl()
  const paths = useContext(Destinations)
  const login = paths.kind === 'login'
  return (
    <Box className={actions}>
      <Condition match={login}>
        <Link className={outline} action='secondary' variant='standalone' href={paths.registration}>
          {intl.formatMessage(messages.register)}
        </Link>
      </Condition>
      <Button
        {...buttonProps}
        shape={primary}
        fullWidth={!login}
        disabled={buttonProps.disabled || isSubmitting}
      >
        {intl.formatMessage(paths.submit)}
      </Button>
    </Box>
  )
}

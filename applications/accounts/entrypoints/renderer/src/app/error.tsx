'use client'

import { useEffect }          from 'react'
import { useIntl }            from 'react-intl'

import { Button }             from '@serenity/ui/button'
import { Grid }               from '@serenity/ui/layout'
import { Title }              from '@serenity/ui/text'
import { reportBrowserError } from '@serenity/error-reporting/browser'

import { failure }            from './layout/styles.css.js'
import { messages }           from './locales/messages.js'

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string }
  retry: () => void
}) {
  const intl = useIntl()

  useEffect(() => {
    if (!error.digest) reportBrowserError(error)
  }, [error])

  return (
    <Grid className={failure} role='alert'>
      <Title>{intl.formatMessage(messages.failure)}</Title>
      <Button type='button' onClick={retry}>
        {intl.formatMessage(messages.retry)}
      </Button>
    </Grid>
  )
}

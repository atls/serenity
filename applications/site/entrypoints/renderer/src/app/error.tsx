'use client'

import { useEffect }          from 'react'
import { useIntl }            from 'react-intl'

import { Button }             from '@serenity/ui/button'
import { Main }               from '@serenity/ui/layout'
import { Title }              from '@serenity/ui/text'
import { reportBrowserError } from '@serenity/error-reporting/browser'

import { messages }           from './locales/messages.js'
import { failure }            from './styles.css.js'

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
    <Main display='grid' className={failure} role='alert'>
      <Title>{intl.formatMessage(messages.failure)}</Title>
      <Button type='button' onClick={retry}>
        {intl.formatMessage(messages.retry)}
      </Button>
    </Main>
  )
}

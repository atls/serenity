'use client'

import { useEffect }          from 'react'
import { useIntl }            from 'react-intl'

import { Button }             from '@serenity/ui/button'
import { Main }               from '@serenity/ui/layout'
import { Title }              from '@serenity/ui/text'
import { reportBrowserError } from '@serenity/error-reporting/browser'

import { container }          from './layout/styles.css.js'
import { heading }            from './layout/styles.css.js'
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
    <Main display='block' className={container} role='alert'>
      <Title className={heading}>{intl.formatMessage(messages.failure)}</Title>
      <Button type='button' onClick={retry}>
        {intl.formatMessage(messages.retry)}
      </Button>
    </Main>
  )
}

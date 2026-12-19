'use client'

import { useEffect }          from 'react'
import { useIntl }            from 'react-intl'

import { Button }             from '@serenity/ui/button'
import { Box }                from '@serenity/ui/layout'
import { reportBrowserError } from '@serenity/error-reporting/browser'
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const intl = useIntl()
  useEffect(() => {
    if (!error.digest) reportBrowserError(error)
  }, [error])
  return (
    <Box role='alert'>
      <Button onClick={reset}>
        {intl.formatMessage({
          id: 'storefront.retry',
          defaultMessage: 'Не удалось загрузить страницу. Повторить',
        })}
      </Button>
    </Box>
  )
}

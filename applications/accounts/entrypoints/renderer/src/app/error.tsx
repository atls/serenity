'use client'

import { useEffect }          from 'react'

import { reportBrowserError } from '@serenity/error-reporting/browser'

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string }
  retry: () => void
}) {
  useEffect(() => {
    if (!error.digest) reportBrowserError(error)
  }, [error])

  return (
    <main role='alert'>
      <h1>Не удалось загрузить страницу</h1>
      <button type='button' onClick={retry}>
        Повторить
      </button>
    </main>
  )
}

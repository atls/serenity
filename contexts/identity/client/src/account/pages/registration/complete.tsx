'use client'

import { useIntl }       from 'react-intl'

import { secondaryLink } from '@serenity/ui/button'

import messages          from './locales/confirmation.js'
export function RegistrationCompletePage({
  siteUrl,
  accountUrl,
}: {
  siteUrl: string
  accountUrl: string
}) {
  const intl = useIntl()
  return (
    <>
      <h1>{intl.formatMessage(messages.welcome)}</h1>
      <a href={accountUrl} className={secondaryLink}>
        {intl.formatMessage(messages.openProfile)}
      </a>
      <a href={siteUrl}>{intl.formatMessage(messages.backToMain)}</a>
    </>
  )
}

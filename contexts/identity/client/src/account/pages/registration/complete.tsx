'use client'

import { useIntl }       from 'react-intl'

import { Link }          from '@serenity/ui/link'
import { secondaryLink } from '@serenity/ui/button'

import { AccessHeading } from '../../widgets/access/index.js'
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
      <AccessHeading>{intl.formatMessage(messages.welcome)}</AccessHeading>
      <Link href={accountUrl} className={secondaryLink}>
        {intl.formatMessage(messages.openProfile)}
      </Link>
      <Link href={siteUrl}>{intl.formatMessage(messages.backToMain)}</Link>
    </>
  )
}

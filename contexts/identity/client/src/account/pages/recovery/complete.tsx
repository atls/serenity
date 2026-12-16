'use client'

import { useIntl }       from 'react-intl'

import { Link }          from '@serenity/ui/link'
import { Paragraph }     from '@serenity/ui/text'

import { AccessHeading } from '../../widgets/access/index.js'
import { notice }        from '../../widgets/access/index.js'
import messages          from './locales/confirmation.js'
export function RecoveryCompletePage({ siteUrl }: { siteUrl: string }) {
  const intl = useIntl()
  return (
    <>
      <AccessHeading>{intl.formatMessage(messages.resetPassword)}</AccessHeading>
      <Paragraph className={notice}>{intl.formatMessage(messages.description)}</Paragraph>
      <Link href={siteUrl}>{intl.formatMessage(messages.backToMain)}</Link>
    </>
  )
}

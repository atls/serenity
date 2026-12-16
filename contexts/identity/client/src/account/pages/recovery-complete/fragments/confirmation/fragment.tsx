import { useIntl } from 'react-intl'

import messages    from '../../locales/messages.js'
export function RecoveryCompleteFragment({ siteUrl }: { siteUrl: string }) {
  const intl = useIntl()
  return (
    <>
      <h1>{intl.formatMessage(messages.resetPassword)}</h1>
      <p>{intl.formatMessage(messages.description)}</p>
      <a href={siteUrl}>{intl.formatMessage(messages.backToMain)}</a>
    </>
  )
}

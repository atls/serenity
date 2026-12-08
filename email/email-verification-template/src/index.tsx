import { useIntl }  from 'react-intl'
import React        from 'react'

import { Template } from './Template.js'

const EmailVerificationTemplate = ({ url }: { url: { query?: { email?: { verificationToken: string }; webVersionUrl?: string } } }) => {
  const data = url.query || {}
  const intl = useIntl()

  const link = `${process.env.ACCOUNTS_URL}/verify/${
    data && data.email && data.email.verificationToken
  }`

  return <Template {...data} link={link} intl={intl} />
}

export default EmailVerificationTemplate

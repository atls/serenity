import { useIntl }  from 'react-intl'
import React        from 'react'

import { Template } from './Template.js'

const ResetPasswordTemplate = ({
  url,
}: {
  url: { query?: { resetToken?: string; webVersionUrl?: string } }
}) => {
  const data = url.query || {}
  const intl = useIntl()

  const link = `${process.env.ACCOUNTS_URL}/change-password/${data.resetToken}`

  return <Template {...data} link={link} intl={intl} />
}

export default ResetPasswordTemplate

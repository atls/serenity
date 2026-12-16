import React                    from 'react'

import { Seo }                  from './metadata.js'
import { RecoveryCompletePage } from './page.js'

function Page(props: React.ComponentProps<typeof RecoveryCompletePage>) {
  return (
    <>
      <Seo />
      <RecoveryCompletePage {...props} />
    </>
  )
}

Page.getInitialProps = (context: {
  req?: { headers: Record<string, Array<string> | string | undefined> }
}) => {
  if (context.req) {
    const rawHost = context.req.headers['x-forwarded-host'] ?? context.req.headers.host
    const host = Array.isArray(rawHost) ? rawHost[0] : rawHost
    if (!host) return {}

    return {
      accountUrl: `https://${host.replace('accounts.', 'cabinet.')}`,
      siteUrl: `https://${host.replace('accounts.', '')}`,
    }
  }

  return {}
}

export default Page

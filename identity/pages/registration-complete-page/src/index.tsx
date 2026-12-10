import React                        from 'react'

import { RegistrationCompletePage } from './RegistrationCompletePage.js'
import { Seo }                      from './Seo.js'

export default class Page extends React.Component<
  React.ComponentProps<typeof RegistrationCompletePage>
> {
  static async getInitialProps(context: {
    req?: { headers: Record<string, Array<string> | string | undefined> }
  }) {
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

  render() {
    return (
      <>
        <Seo />
        <RegistrationCompletePage {...this.props} />
      </>
    )
  }
}

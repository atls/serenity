import { KratosClient, KratosClientProvider } from '@atls/next-identity-integration'
import App                    from 'next/app'
import React                  from 'react'
import { compose } from 'recompose'

import { ThemeProvider }      from '@ui/theme'
import { injectGlobalStyles } from '@ui/theme'

import { withEmotion }        from '../providers/index.js'
import { withIntl }           from '../providers/index.js'

const clientContext = { kratosClient: new KratosClient({ basePath: '/kratos' }), returnToSettingsUrl: '/profile/settings' }

class AccountsApp extends App {
  static async getInitialProps({ Component, ctx }: any): Promise<any> {
    let props: any = {}

    if (Component.getInitialProps) {
      props = await Component.getInitialProps(ctx)
    }

    if (!(process as any).browser) {
      const forwardedHost = ctx.req.headers['x-forwarded-host'] || ctx.req.headers.host
      const host = Array.isArray(forwardedHost)
        ? forwardedHost[0]
        : forwardedHost || 'localhost:3002'

      const forwardedProtocol = ctx.req.headers['x-forwarded-proto']
      const protocol = Array.isArray(forwardedProtocol)
        ? forwardedProtocol[0]
        : forwardedProtocol ||
          (host.includes('localhost') || host.startsWith('127.0.0.1') ? 'http' : 'https')

      props.accountUrl = `${protocol}://${host.replace('accounts.', 'cabinet.')}`
      props.siteUrl = `${protocol}://${host.replace('accounts.', '')}`
    }

    return props
  }

  render() {
    const { Component, ...props } = this.props

    return <KratosClientProvider value={clientContext}><Component {...props} /></KratosClientProvider>
  }
}

export const withProviders = compose(
  withIntl({
    default: 'ru',
  }),
  withEmotion({
    Provider: ThemeProvider,
    injectGlobalStyles,
  })
)

export default withProviders(AccountsApp)

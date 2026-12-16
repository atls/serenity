import '@ui/theme/styles'

import type { AppContext }      from 'next/app'
import type { AppInitialProps } from 'next/app'

import { KratosClient }         from '@atls/next-identity-integration'
import { KratosClientProvider } from '@atls/next-identity-integration'
import App                      from 'next/app'
import React                    from 'react'

import { ThemeProvider }        from '@ui/theme'
import { injectGlobalStyles }   from '@ui/theme'

import { withEmotion }          from '../providers/index.js'
import { withIntl }             from '../providers/index.js'

const clientContext = {
  kratosClient: new KratosClient({ basePath: '/kratos' }),
  returnToSettingsUrl: '/profile/settings',
}

class AccountsApp extends App {
  static async getInitialProps({
    Component,
    ctx,
  }: AppContext): Promise<
    AppInitialProps<Record<string, unknown>> & { accountUrl?: string; siteUrl?: string }
  > {
    const pageProps: Record<string, unknown> = (await Component.getInitialProps?.(ctx)) ?? {}
    if (!ctx.req) return { ...pageProps, pageProps }

    const { headers } = ctx.req
    const forwardedHost = headers['x-forwarded-host'] || headers.host
    const host =
      (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost) || 'localhost:3002'
    const forwardedProtocol = headers['x-forwarded-proto']
    const protocol =
      (Array.isArray(forwardedProtocol) ? forwardedProtocol[0] : forwardedProtocol) ||
      (host.includes('localhost') || host.startsWith('127.0.0.1') ? 'http' : 'https')

    return {
      ...pageProps,
      pageProps,
      accountUrl: process.env.SERENITY_ACCOUNTS_URL
        ? new URL('/profile/settings', process.env.SERENITY_ACCOUNTS_URL).href
        : `${protocol}://${host.replace('accounts.', 'cabinet.')}`,
      siteUrl: process.env.SERENITY_SITE_URL || `${protocol}://${host.replace('accounts.', '')}`,
    }
  }

  render() {
    const { Component, ...props } = this.props

    return (
      <KratosClientProvider value={clientContext}>
        <Component {...props} />
      </KratosClientProvider>
    )
  }
}

export default withIntl({ default: 'ru' })(
  withEmotion({ Provider: ThemeProvider, injectGlobalStyles })(AccountsApp)
)

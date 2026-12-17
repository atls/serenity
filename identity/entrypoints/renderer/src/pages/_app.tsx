import type { AppProps }        from 'next/app'

import { KratosClient }         from '@atls/next-identity-integration'
import { KratosClientProvider } from '@atls/next-identity-integration'
import React                    from 'react'

import { ThemeProvider }        from '@ui/theme'
import { injectGlobalStyles }   from '@ui/theme'

import { withEmotion }          from '../providers/index.js'
import { withIntl }             from '../providers/index.js'

const clientContext = {
  kratosClient: new KratosClient({ basePath: '/kratos' }),
  returnToSettingsUrl: '/profile/settings',
}

function AccountsApp({ Component, pageProps }: AppProps) {
  return (
    <KratosClientProvider value={clientContext}>
      <Component {...pageProps} />
    </KratosClientProvider>
  )
}

const StyledApp = withEmotion({ Provider: ThemeProvider, injectGlobalStyles })(AccountsApp)

export default withIntl({ default: 'ru' })<AppProps>((props) => <StyledApp {...props} />)

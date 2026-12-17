import '@ory/elements-react/theme/styles.css'

import type { AppProps }      from 'next/app'

import React                  from 'react'

import { ThemeProvider }      from '@ui/theme'
import { injectGlobalStyles } from '@ui/theme'

import { withEmotion }        from '../providers/index.js'
import { withIntl }           from '../providers/index.js'

function AccountsApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}

const StyledApp = withEmotion({ Provider: ThemeProvider, injectGlobalStyles })(AccountsApp)

export default withIntl({ default: 'ru' })<AppProps>((props) => <StyledApp {...props} />)

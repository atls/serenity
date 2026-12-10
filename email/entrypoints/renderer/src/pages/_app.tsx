import type { AppProps }      from 'next/app'

import App                    from 'next/app'

import { ThemeProvider }      from '@ui/theme'
import { injectGlobalStyles } from '@ui/theme'

import { withEmotion }        from '../providers/index.js'
import { withIntl }           from '../providers/index.js'

export default withIntl({ default: 'ru' })(
  withEmotion({ Provider: ThemeProvider, injectGlobalStyles })<
    AppProps & { locale: string; messages: Record<string, string> }
  >(App)
)

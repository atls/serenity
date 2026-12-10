import { Component }     from 'react'
import React             from 'react'

import { CacheProvider } from '@emotion/react'
import { ThemeProvider } from '@ui/theme'
import createCache       from '@emotion/cache'

const cache = createCache({
  key: 'emotion',
})

export const withEmotion = ({ Provider = ThemeProvider, injectGlobalStyles }: { Provider?: typeof ThemeProvider; injectGlobalStyles?: () => void }) =>
  <P extends object>(WrapperComponent: React.ComponentType<P>) =>
    class WithEmotion extends Component<P> {
      constructor(props: P) {
        super(props)

        if (injectGlobalStyles) {
          injectGlobalStyles()
        }
      }

      render() {
        return (
          <CacheProvider value={cache}>
            <Provider>
              <WrapperComponent {...this.props} />
            </Provider>
          </CacheProvider>
        )
      }
    }

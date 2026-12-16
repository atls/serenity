'use client'

import type { NormalizedCacheObject } from '@apollo/client'
import type { Provider }              from 'react'
import type { ReactNode }             from 'react'

import type { links }                 from './links.js'

import { ApolloProvider }             from '@apollo/client/react'
import { UserProvider }               from '@atls/react-user'
import { IntlProvider }               from 'react-intl'
import { useMemo }                    from 'react'

import { ChatLogin }                  from '@collaboration/client/discussion/chat'
import { ReplyAccess }                from '@collaboration/client/project/replies'
import { ChatProvider }               from '@ui/chat'
import { ThemeProvider }              from '@ui/theme'
import { createClient }               from '@serenity/api/serenity/public/client'
import Catalog                        from '@site/catalog-fragment'
import Footer                         from '@site/footer-fragment'
import Navigation                     from '@site/navigation-fragment'

import { authLink }                   from './links.js'

const SessionUserProvider = UserProvider as Provider<string | null>

interface StorefrontProps {
  navigation: ReturnType<typeof links>
  children: ReactNode
  user: string | null
  apolloState: NormalizedCacheObject
  apolloUrl: string
  footer?: boolean
}

export function Storefront({
  children,
  navigation,
  user,
  apolloState,
  apolloUrl,
  footer = true,
}: StorefrontProps) {
  const access = useMemo(
    () => ({
      onLogin: () => {
        window.location.assign(authLink(navigation, 'signin', window.location.href))
      },
      onRegistration: () => {
        window.location.assign(authLink(navigation, 'signup', window.location.href))
      },
    }),
    [navigation]
  )
  const login = access.onLogin
  const client = useMemo(() => createClient({ apolloUrl, apolloState }), [apolloUrl, apolloState])
  return (
    <ApolloProvider client={client}>
      <SessionUserProvider value={user}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <ChatProvider>
              <Navigation
                settings={navigation.settings}
                logout={navigation.logout}
                onLogin={access.onLogin}
              />
              <Catalog />
              <ReplyAccess.Provider value={access}>
                <ChatLogin.Provider value={login}>
                  <main>{children}</main>
                </ChatLogin.Provider>
              </ReplyAccess.Provider>
              {footer && <Footer />}
            </ChatProvider>
          </ThemeProvider>
        </IntlProvider>
      </SessionUserProvider>
    </ApolloProvider>
  )
}

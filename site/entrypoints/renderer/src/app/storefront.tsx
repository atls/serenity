'use client'

import type { NormalizedCacheObject } from '@apollo/client'
import type { Provider }              from 'react'
import type { ReactNode }             from 'react'

import { ApolloProvider }             from '@apollo/client/react'
import { UserProvider }               from '@atls/react-user'
import { IntlProvider }               from 'react-intl'
import { useMemo }                    from 'react'

import { ChatProvider }               from '@ui/chat'
import { ThemeProvider }              from '@ui/theme'
import { createClient }               from '@serenity/api/serenity/public/client'
import Catalog                        from '@site/catalog-fragment'
import Footer                         from '@site/footer-fragment'
import Navigation                     from '@site/navigation-fragment'

const SessionUserProvider = UserProvider as Provider<string | null>

interface StorefrontProps {
  children: ReactNode
  user: string | null
  apolloState: NormalizedCacheObject
  apolloUrl: string
  footer?: boolean
}

export function Storefront({
  children,
  user,
  apolloState,
  apolloUrl,
  footer = true,
}: StorefrontProps) {
  const client = useMemo(() => createClient({ apolloUrl, apolloState }), [apolloUrl, apolloState])
  return (
    <ApolloProvider client={client}>
      <SessionUserProvider value={user}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <ChatProvider>
              <Navigation />
              <Catalog />
              <main>{children}</main>
              {footer && <Footer />}
            </ChatProvider>
          </ThemeProvider>
        </IntlProvider>
      </SessionUserProvider>
    </ApolloProvider>
  )
}

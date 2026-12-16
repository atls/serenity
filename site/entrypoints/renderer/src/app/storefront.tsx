'use client'

import type { NormalizedCacheObject } from '@apollo/client'
import type { Provider }              from 'react'
import type { ReactNode }             from 'react'

import { ApolloProvider }             from '@apollo/client/react'
import { UserProvider }               from '@atls/react-user'
import { useMemo }                    from 'react'

import { Main }                       from '@serenity/ui/layout'
import { ChatProvider }               from '@ui/chat'
import { DrawerProvider }             from '@ui/drawer'
import { ThemeProvider }              from '@ui/theme'
import { createClient }               from '@serenity/api/serenity/public/client'
import Catalog                        from '@site/catalog-fragment'
import Navigation                     from '@site/navigation-fragment'

const SessionUserProvider = UserProvider as Provider<string | null>

interface StorefrontProps {
  children: ReactNode
  user: string | null
  apolloState: NormalizedCacheObject
  apolloUrl: string
}

export function Storefront({ children, user, apolloState, apolloUrl }: StorefrontProps) {
  const client = useMemo(() => createClient({ apolloUrl, apolloState }), [apolloUrl, apolloState])
  return (
    <ApolloProvider client={client}>
      <SessionUserProvider value={user}>
        <ThemeProvider>
          <ChatProvider>
            <DrawerProvider>
              <Navigation />
              <Catalog />
            </DrawerProvider>
            <Main display='block'>{children}</Main>
          </ChatProvider>
        </ThemeProvider>
      </SessionUserProvider>
    </ApolloProvider>
  )
}

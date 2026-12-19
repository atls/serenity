'use client'

import type { Provider }   from 'react'
import type { ReactNode }  from 'react'

import type { storefront } from './request.js'

import { ApolloProvider }  from '@apollo/client/react'
import { UserProvider }    from '@atls/react-user'
import { usePathname }     from 'next/navigation.js'
import { useSearchParams } from 'next/navigation.js'
import { useMemo }         from 'react'
import dynamic             from 'next/dynamic.js'

import { AccessContext }   from '@collaboration/client/access'
import { ChatProvider }    from '@collaboration/client/discussion/session'
import { Main }            from '@serenity/ui/layout'
import { createClient }    from '@serenity/api/serenity/public/client'
import Navigation          from '@site/navigation-fragment'

import { useNavigation }   from '../navigation/hook/hook.js'
import { content }         from './styles.css.js'

const Session = UserProvider as Provider<string | null>
const Chat = dynamic(async () => (await import('@collaboration/client/discussion/chat')).Chat, {
  ssr: false,
})
type Props = ReturnType<Awaited<ReturnType<typeof storefront>>['props']> & {
  children: ReactNode
}
export function Storefront({
  children,
  user,
  apolloUrl,
  credentials,
  apolloState,
  links,
  name,
  logo,
}: Props) {
  const pathname = usePathname()
  const query = useSearchParams().toString()
  const menu = useNavigation(links, `${pathname}?${query}`.replace(/\?$/u, ''))
  const client = useMemo(
    () => createClient({ apolloUrl, credentials, apolloState }),
    [apolloUrl, credentials, apolloState]
  )
  return (
    <ApolloProvider client={client}>
      <Session value={user}>
        <ChatProvider key={user} chat={<Chat />}>
          <AccessContext value={menu}>
            <Navigation {...menu} brand={name} logo={logo} />
            <Main className={content}>{children}</Main>
          </AccessContext>
        </ChatProvider>
      </Session>
    </ApolloProvider>
  )
}

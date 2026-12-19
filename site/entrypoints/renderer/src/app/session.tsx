'use client'

import type { MeQuery }       from '@serenity/api/serenity/public'
import type { ClientOptions } from '@serenity/api/serenity/public/client'
import type { Provider }      from 'react'
import type { ReactNode }     from 'react'

import { ApolloProvider }     from '@apollo/client/react'
import { UserProvider }       from '@atls/react-user'
import { useMemo }            from 'react'
import dynamic                from 'next/dynamic.js'

import { ChatProvider }       from '@collaboration/client/discussion/session'
import { createClient }       from '@serenity/api/serenity/public/client'

const User = UserProvider as Provider<string | null>
const Chat = dynamic(async () => (await import('@collaboration/client/discussion/chat')).Chat, {
  ssr: false,
})

interface Props extends ClientOptions {
  children: ReactNode
  user: string | null
  me: MeQuery['me']
}

export function Session({ children, user, me, apolloUrl, credentials }: Props) {
  const client = useMemo(() => createClient({ apolloUrl, credentials }), [apolloUrl, credentials])
  return (
    <ApolloProvider client={client}>
      <User value={user}>
        <ChatProvider me={me} chat={<Chat />}>
          {children}
        </ChatProvider>
      </User>
    </ApolloProvider>
  )
}

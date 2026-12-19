import type { MeQuery }    from '@serenity/api/serenity/public'
import type { ReactNode }  from 'react'

import type { ActiveChat } from './widgets/chat/model/interfaces.js'

import { useUser }         from '@atls/react-user'
import { createContext }   from 'react'
import { useMemo }         from 'react'
import { useState }        from 'react'
import React               from 'react'

import { Condition }       from '@ui/condition'

interface Session {
  active?: ActiveChat
  open: (chat?: ActiveChat) => void
  close: () => void
}
export const ChatSession = createContext<Session | null>(null)

export function ChatProvider({
  children,
  chat,
  me: viewer,
}: {
  children: ReactNode
  chat: ReactNode
  me: MeQuery['me']
}) {
  const user: unknown = useUser()
  const [active, setActive] = useState<ActiveChat>()
  const me = user && viewer?.id === user ? viewer : null
  const enabled =
    me?.profile?.type === 'customer' ||
    (me?.profile?.type === 'specialist' && me.member?.account.type === 'pro')
  const session = useMemo<Session | null>(
    () =>
      enabled
        ? {
            active,
            open: (recipient = {}) => {
              setActive(recipient)
            },
            close: () => {
              setActive(undefined)
            },
          }
        : null,
    [enabled, active]
  )
  return (
    <ChatSession.Provider value={session}>
      {children}
      <Condition match={enabled}>{chat}</Condition>
    </ChatSession.Provider>
  )
}

import { useQuery }   from '@apollo/client/react'
import { useUser }    from '@atls/react-user'
import { useContext } from 'react'

import { MeDocument } from '@serenity/api/serenity/public'
import { useChat }    from '@ui/chat'

import { ChatLogin }  from '../access.js'
import { canChat }    from '../access.js'

export function useContact() {
  const user: unknown = useUser()
  const owner = typeof user === 'string' && user ? user : null
  const login = useContext(ChatLogin)
  const { openChat } = useChat('chat')
  const { data } = useQuery(MeDocument, { skip: !owner, fetchPolicy: 'cache-only' })
  if (!owner) return { owner: null, contact: login }
  const me = data?.me
  const allowed = me?.id === owner && canChat(me.profile?.type, me.member?.account.type)
  return { owner, contact: allowed ? openChat : null }
}

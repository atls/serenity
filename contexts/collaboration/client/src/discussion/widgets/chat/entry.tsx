import { useUser }      from '@atls/react-user'
import { useContext }   from 'react'
import { useEffect }    from 'react'
import React            from 'react'

import { ChatSession }  from '../../session.js'
import { Chat as View } from './view.js'
import { useChat }      from './hook/hook.js'

export function Chat() {
  const session = useContext(ChatSession)
  const user: unknown = useUser()
  const { onAddChat, ...data } = useChat()
  const active = session?.active
  useEffect(() => {
    if (active?.id) onAddChat(active)
  }, [active, onAddChat])
  if (!session || typeof user !== 'string') return null
  const { open: onOpen, close: onClose } = session
  return <View {...data} owner={user} active={active} onOpen={onOpen} onClose={onClose} />
}

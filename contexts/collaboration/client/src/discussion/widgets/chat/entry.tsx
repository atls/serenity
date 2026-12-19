import { useContext }   from 'react'
import { useEffect }    from 'react'
import React            from 'react'

import { ChatSession }  from '@collaboration/client/discussion/session'

import { Chat as View } from './view.js'
import { useChat }      from './hook/hook.js'

export function Chat() {
  const session = useContext(ChatSession)
  const { onAddChat, ...data } = useChat()
  const active = session?.active
  useEffect(() => {
    if (active?.id) onAddChat(active)
  }, [active, onAddChat])
  if (!session) return null
  const { open: onOpen, close: onClose } = session
  return <View {...data} active={active} onOpen={onOpen} onClose={onClose} />
}

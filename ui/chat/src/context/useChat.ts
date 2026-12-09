import type { ChatStore } from './ChatStore.js'

import { useCallback }    from 'react'
import { useContext }     from 'react'
import { useEffect }      from 'react'
import { useMemo }        from 'react'
import { useState }       from 'react'

import { ChatContext }    from './ChatContext.js'

export const useChat = (id: string) => {
  const store: ChatStore = useContext(ChatContext)

  if (!store) {
    throw new Error('Missing <ChatProvider>')
  }

  const [visible, setVisible] = useState(false)
  const [activeChat, setActiveChat] = useState('')

  useEffect(() => {
    const update = (visibleChat: boolean, active?: string) => {
      setVisible(visibleChat)
      setActiveChat(active ?? '')
    }
    store.addListener(id, update)

    return () => {
      store.removeListener(id, update)
    }
  }, [id, store])

  const open = useMemo(() => store.open.bind(store, id), [id, store])
  const close = useMemo(() => store.close.bind(store, id), [id, store])
  const openChat = useCallback(
    (recipientId: string) => {
      store.openChat(id, recipientId)
    },
    [id, store]
  )

  return { visible, activeChat, open, close, openChat }
}

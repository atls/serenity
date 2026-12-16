import { useUser }              from '@atls/react-user'
import { useEffect }            from 'react'
import { useIntl }              from 'react-intl'
import React                    from 'react'

import { useChat as useUiChat } from '@ui/chat'

import { Chat }                 from './view.js'
import { useChat }              from './model/useChat.js'

export const ChatFragment = () => {
  const intl = useIntl()
  const { onAddChat, discussions, ...data } = useChat()
  const user: unknown = useUser()
  const owner = typeof user === 'string' ? user : undefined

  const { visible, activeChat, open, close, openChat } = useUiChat('chat')

  useEffect(() => {
    if (activeChat.id) {
      onAddChat(activeChat)
    }
  }, [activeChat, onAddChat])

  const unread = discussions.some((discussion) =>
    discussion.messages.some((message) => !message.read))

  return (
    <Chat
      visible={visible}
      intl={intl}
      activeChat={activeChat}
      unread={unread}
      discussions={discussions}
      {...data}
      owner={owner}
      onOpen={open}
      onClose={close}
      onOpenChat={openChat}
    />
  )
}

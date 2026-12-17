import type { ComponentProps } from 'react'
import type { IntlShape }      from 'react-intl'

import React                   from 'react'

import { ChatButton }          from '@ui/chat'
import { Chat as UIChat }      from '@ui/chat'
import { SlideDrawer }         from '@ui/drawer'

import defaultMessages         from './locales/messages.js'

export const Chat = ({
  intl,
  visible,
  messages,
  loading,
  discussions,
  activeChat,
  unread,
  owner,
  onSave,
  onChangeMessage,
  onOpen,
  onClose,
  onOpenChat,
}: Pick<
  ComponentProps<typeof UIChat>,
  | 'activeChat'
  | 'discussions'
  | 'messages'
  | 'onClose'
  | 'onOpenChat'
  | 'owner'
> & {
  intl: IntlShape
  visible: boolean
  loading: boolean
  unread: boolean
  onSave: (recipient: string) => void
  onChangeMessage: (value: string, recipient: string) => void
  onOpen: () => void
}) => (
  <>
    <SlideDrawer
      visible={!visible}
      top='auto'
      left='auto'
      right={24}
      bottom={24}
      overflowY='visible'
      direction='bottom'
      lockScroll={false}
      bg='transparent'
    >
      <ChatButton unread={unread} onClick={onOpen} />
    </SlideDrawer>
    <SlideDrawer
      visible={visible}
      top={[0, 'auto']}
      left={[0, 'auto']}
      right={[0, 24]}
      bottom={[0, 24]}
      direction='bottom'
      lockScroll={false}
    >
      <UIChat
        messages={messages}
        discussions={discussions}
        inputPlaceholder={intl.formatMessage(defaultMessages.inputPlaceholder)}
        title={intl.formatMessage(defaultMessages.title)}
        owner={owner}
        disable={loading}
        activeChat={activeChat}
        onClose={onClose}
        onSend={onSave}
        onChange={onChangeMessage}
        onOpenChat={onOpenChat}
      />
    </SlideDrawer>
  </>
)

import type { Theme }                  from '@emotion/react'
import type { theme as serenityTheme } from '@ui/theme'

import type { ActiveChat }             from './discussion.interfaces.js'
import type { Discussion }             from './discussion.interfaces.js'

import styled                          from '@emotion/styled'
import { ifProp }                      from 'styled-tools'
import React                           from 'react'

import { Avatar }                      from '@ui/avatar'
import { CloseIcon }                   from '@ui/icons'
import { ForwardArrowLeftIcon }        from '@ui/icons'
import { Box }                         from '@ui/layout'
import { Column }                      from '@ui/layout'
import { Layout }                      from '@ui/layout'
import { Row }                         from '@ui/layout'
import { Text }                        from '@ui/text'

import { InnerChat }                   from './InnerChat.js'

interface ActiveProps {
  active: boolean
}

interface ItemProps {
  unread: boolean
}

const Container = styled.div(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column' as const,
  width: '100%',
  height: '100%',
  boxSizing: 'border-box' as const,
  border: (theme as typeof serenityTheme).borders.codgray,
  boxShadow: (theme as typeof serenityTheme).shadows.woodsmoke,
  borderRadius: '4px',
  '@media (min-width: 40em)': {
    width: 320,
    height: 400,
  },
}))

const activeIcon = ifProp('active', {
  cursor: 'pointer',
  opacity: 1,
  width: 24,
  height: 24,
  marginRight: 16,
  marginLeft: 16,
})

const Icons = styled.div<ActiveProps>(
  {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0,
    width: 16,
  },
  activeIcon
)

const unread = ifProp('unread', ({ theme }: { theme: Theme }) => ({
  backgroundColor: (theme as typeof serenityTheme).colors.alabaster,
}))

const ChatItem = styled.div<ItemProps>(
  ({ theme }) => ({
    display: 'flex',
    width: '100%',
    boxShadow: (theme as typeof serenityTheme).shadows['inner-black'],
    padding: '12px 16px',
    boxSizing: 'border-box' as const,
    cursor: 'pointer',
    flexShrink: 0,
    '&:hover': {
      backgroundColor: (theme as typeof serenityTheme).colors.alabaster,
    },
    '&:last-of-type': {
      boxShadow: 'none',
    },
  }),
  unread
)

const doNothing = () => {
  // do nothing
}

interface ChatProps {
  discussions?: Array<Discussion>
  messages?: Record<string, string>
  title?: string
  inputPlaceholder?: string
  disable?: boolean
  activeChat?: ActiveChat
  owner?: string
  onClose?: () => void
  onSend?: (recipient: string) => void
  onChange?: (value: string, recipient: string) => void
  onOpenChat: (chat: ActiveChat) => void
}

export const Chat = ({
  discussions = [],
  messages = {},
  title = 'Диалоги',
  inputPlaceholder = 'Напишите сообщение…',
  disable = false,
  activeChat = {},
  owner = '',
  onClose = doNothing,
  onSend = doNothing,
  onChange = doNothing,
  onOpenChat,
}: ChatProps) => (
  <Container>
    <Box bg='whitesmoke' flexBasis={56} boxShadow='inner-black'>
      <Row alignItems='center'>
        <Icons
          active={Boolean(activeChat.id)}
          onClick={() => {
            onOpenChat({ id: '' })
          }}
        >
          <ForwardArrowLeftIcon color='#999999' width={16} height={16} />
        </Icons>
        <Layout flexGrow={1}>
          <Text fontSize='regular' fontWeight='medium' lineHeight='medium' wordBreak='break-word'>
            {!activeChat.id ? title : activeChat.name}
          </Text>
        </Layout>
        <Icons active onClick={onClose}>
          <CloseIcon color='#999999' width={12} height={12} />
        </Icons>
      </Row>
    </Box>
    <Box position='relative' height='100%' width='100%' overflowX='hidden' overflowY='auto'>
      <Box
        bg='white'
        flexDirection='column'
        width='100%'
        height='100%'
        position='absolute'
        overflow='auto'
      >
        {discussions.map((item) => (
          <ChatItem
            key={item.id}
            unread={item.messages[0] && item.messages.some((message) => !message.read)}
            onClick={() => {
              onOpenChat({
                id: item.recipient.id,
                name:
                  item.recipient.member?.interaction.formOfWork === 'company'
                    ? item.recipient.member.interaction.name
                    : `${item.recipient.profile.personalInformation.firstName} ${item.recipient.profile.personalInformation.lastName}`,
                photo: item.recipient.profile.photo?.url || null,
              })
            }}
          >
            <Layout>
              <Avatar width={40} height={40} color='alto' src={item.recipient.profile.photo?.url} />
            </Layout>
            <Layout flexBasis={16} />
            <Layout>
              <Column>
                <Layout>
                  <Row justifyContent='space-between' alignItems='baseline'>
                    <Layout>
                      <Text fontWeight='medium' lineHeight='medium' wordBreak='break-word'>
                        {item.recipient.member?.interaction.formOfWork === 'company'
                          ? item.recipient.member.interaction.name
                          : `${item.recipient.profile.personalInformation.firstName} ${item.recipient.profile.personalInformation.lastName}`}
                      </Text>
                    </Layout>
                    {item.messages[0] && (
                      <>
                        <Layout flexBasis={20} />
                        <Layout>
                          <Text fontSize='micro' color='silver'>
                            {item.messages[item.messages.length - 1].sendDate?.toLocaleString(
                              'ru',
                              {
                                day: 'numeric',
                                month: 'numeric',
                                year: 'numeric',
                              }
                            )}
                          </Text>
                        </Layout>
                      </>
                    )}
                  </Row>
                </Layout>
                {item.messages[0] && (
                  <Layout width={232}>
                    <Text
                      color='stormdust'
                      lineHeight='medium'
                      textOverflow='ellipsis'
                      style={{ overflowX: 'hidden', whiteSpace: 'nowrap' }}
                    >
                      {item.messages[item.messages.length - 1].content}
                    </Text>
                  </Layout>
                )}
              </Column>
            </Layout>
          </ChatItem>
        ))}
      </Box>
      {discussions.map((item) => (
        <InnerChat
          key={item.recipient.id}
          item={item}
          inputValue={messages[item.recipient.id]}
          activeChat={activeChat}
          placeholder={inputPlaceholder}
          disable={disable}
          owner={owner}
          onSend={() => {
            onSend(item.recipient.id)
          }}
          onChange={(value) => {
            onChange(value, item.recipient.id)
          }}
        />
      ))}
    </Box>
  </Container>
)

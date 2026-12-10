import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import React                           from 'react'

import { ChatIcon }                    from '@ui/icons'

const StyledChatButton = styled.div<{ unread: boolean }>(
  ({ theme: providedTheme, unread }) =>
    ({
      width: 56,
      height: 56,
      background: (providedTheme as Partial<typeof serenityTheme>).colors?.white,
      boxSizing: 'border-box',
      borderRadius: '50%',
      boxShadow: (providedTheme as Partial<typeof serenityTheme>).shadows?.woodsmoke,
      border: (providedTheme as Partial<typeof serenityTheme>).borders?.codgray,
      zIndex: 9,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      position: 'relative',
      '&:hover': {
        boxShadow: (providedTheme as Partial<typeof serenityTheme>).shadows?.codgray,
      },
      '&:active': {
        transform: 'scale(0.9)',
      },
      '&::after': {
        display: unread ? 'block' : 'none',
        content: '""',
        position: 'absolute',
        top: '3px',
        right: '3px',
        width: '10px',
        height: '10px',
        borderRadius: '100%',
        backgroundColor: (providedTheme as Partial<typeof serenityTheme>).colors?.chicago,
      },
    }) as const
)

const doNothing = () => {
  // do nothing
}

export const ChatButton = ({ onClick = doNothing, unread = false }) => (
  <StyledChatButton unread={unread} onClick={onClick}>
    <ChatIcon width={20} height={20} color='#999999' />
  </StyledChatButton>
)

import { ifProp } from 'styled-tools'

import styled     from '@emotion/styled'

interface SidebarProps {
  children?: any
  href?: string
  active?: boolean
}

export const SidebarLink: any = styled.a<SidebarProps>(
  ({ theme }: any) => ({
    display: 'flex',
    alignItems: 'center',
    minHeight: 56,
    width: '100%',
    padding: '5px 24px',
    boxSizing: 'border-box',
    fontFamily: theme.fonts.primary,
    fontWeight: theme.fontWeights.medium,
    fontSize: theme.fontSizes.regular,
    lineHeight: theme.lineHeights.extra,
    textDecoration: 'none',
    outline: 0,
    color: theme.colors.stormdust,
    '&:hover': {
      color: theme.colors.black,
    },
  } as const),
  ifProp('active', ({ theme }: any) => ({
    color: theme.colors.black,
    cursor: 'auto',
  }))
)

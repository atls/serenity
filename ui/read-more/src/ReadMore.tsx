import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import { useState }                    from 'react'
import React                           from 'react'

import { Column }                      from '@ui/layout'
import { Layout }                      from '@ui/layout'

const ActiveItem = styled.span(({ theme }) => ({
  color: (theme as typeof serenityTheme).colors.mountainmist,
  fontFamily: (theme as typeof serenityTheme).fonts.primary,
  fontSize: (theme as typeof serenityTheme).fontSizes.regular,
  lineHeight: (theme as typeof serenityTheme).lineHeights.medium,
  marginTop: 18,
  cursor: 'pointer',
  '&:hover': {
    color: (theme as typeof serenityTheme).colors.silver,
  },
}))

const StyledText = styled.p(({ theme }) => ({
  color: (theme as typeof serenityTheme).colors.black,
  fontFamily: (theme as typeof serenityTheme).fonts.primary,
  fontSize: (theme as typeof serenityTheme).fontSizes.regular,
  lineHeight: (theme as typeof serenityTheme).lineHeights.medium,
  margin: 0,
  marginTop: 18,
}))

export const ReadMore = ({
  text,
  activeTitle,
  inactiveTitle = '',
}: {
  text: string
  activeTitle: string
  inactiveTitle?: string
}) => {
  const [active, setActive] = useState(false)
  const index = text.slice(450).indexOf('.')

  if (index === -1) return <StyledText>{text}</StyledText>

  return (
    <Column>
      <Layout>
        <StyledText>{active ? text : text.slice(0, index + 451)}</StyledText>
      </Layout>
      <Layout>
        <ActiveItem
          onClick={() => {
            setActive(!active)
          }}
        >
          {active ? inactiveTitle || activeTitle : activeTitle}
        </ActiveItem>
      </Layout>
    </Column>
  )
}

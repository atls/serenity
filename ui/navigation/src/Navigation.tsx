import type { ReactNode } from 'react'
import type { styleFn }   from 'styled-system'

import styled             from '@emotion/styled'
import { ifProp }         from 'styled-tools'
import { switchProp }     from 'styled-tools'
import React              from 'react'

const base: styleFn = ({ theme }) => ({
  width: '100%',
  position: 'relative',
  display: 'flex',
  flexDirection: 'row',
  backgroundColor: theme.color.surface.navigation,
  color: theme.color.text['on-nav'],
  zIndex: 10,
})

const sizes: styleFn = switchProp('size', {
  normal: {
    height: 56,
  },
})

const fixedPosition: styleFn = ifProp('fixed', { position: 'fixed' })

const Container = styled.div(
  {
    width: '100%',
  },
  sizes
)

const StyledNavigation = styled.div(base, sizes, fixedPosition)

interface NavigationProps {
  children?: ReactNode
  fixed?: boolean
  size?: string
}

const Navigation = ({ size = 'normal', fixed = true, children }: NavigationProps) => (
  <Container size={size}>
    <StyledNavigation fixed={fixed} size={size}>
      {children}
    </StyledNavigation>
  </Container>
)

export { Navigation }

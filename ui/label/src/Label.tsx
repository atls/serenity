import type { ComponentProps }         from 'react'
import type { ComponentRef }           from 'react'
import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import { createElement }               from 'react'
import { forwardRef }                  from 'react'
import { typography }                  from 'styled-system'
import { switchProp }                  from 'styled-tools'

interface LabelProps {
  fontFamily?: string
  fontWeight?: string
  color?: string
  size?: string
}

const colorStyles = switchProp('color', ({ theme }: { theme: typeof serenityTheme }) => ({
  black: {
    background: theme.colors.black,
    color: theme.colors.white,
  },
}))

const sizeStyles = switchProp('size', () => ({
  normal: {
    borderRadius: 6,
    height: 32,
    padding: '0 11px',
    fontSize: 21,
  },
  small: {
    borderRadius: 6,
    height: 24,
    padding: '0 8px',
    fontSize: 14,
  },
}))

const BaseLabel = styled.div<LabelProps>(
  () => ({
    display: 'flex',
    alignItems: 'center',
    textTransform: 'uppercase' as const,
    lineHeight: 1,
    whiteSpace: 'nowrap' as const,
  }),
  typography,
  colorStyles,
  sizeStyles
)

const Label = forwardRef<ComponentRef<typeof BaseLabel>, ComponentProps<typeof BaseLabel>>((
  { color = 'black', size = 'normal', fontFamily = 'primary', fontWeight = 'bold', ...props },
  ref
) => createElement(BaseLabel, { ...props, color, size, fontFamily, fontWeight, ref }))

export { Label }

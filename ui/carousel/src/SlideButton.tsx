import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'

interface SlideButtonProps {
  disabled: boolean
  direction: 'left' | 'right'
}

export const SlideButton = styled.div<SlideButtonProps>(({ theme, disabled, direction }) => {
  const palette = theme as typeof serenityTheme
  return {
    position: 'absolute',
    top: 'calc(50% - 33px)',
    width: 64,
    height: 64,
    background: palette.colors.white,
    boxSizing: 'border-box',
    borderRadius: '50%',
    boxShadow: palette.shadows.codgray,
    zIndex: 9,
    display: disabled ? 'none' : 'flex',
    [direction]: '20px',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    '&:hover': {
      boxShadow: palette.shadows.woodsmoke,
    },
    '&:active': {
      transform: 'scale(0.9)',
    },
    '@media (max-width: 40em)': {
      width: 50,
      height: 50,
    },
  } as const
})

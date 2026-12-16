import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'

import { Link }                        from './Link.js'

export const NavLink = styled(Link)<{ active?: boolean }>(
  ({ theme }) =>
    ({
      display: 'flex',
      alignItems: 'center',
      fontWeight: (theme as typeof serenityTheme).fontWeights.bold,
      fontSize: (theme as typeof serenityTheme).fontSizes.tiny,
      textDecoration: 'none',
      outline: 0,
      whiteSpace: 'nowrap',
      color: (theme as typeof serenityTheme).color.text['on-nav'],
      '&::first-letter': {
        textTransform: 'uppercase',
      },
    }) as const
)

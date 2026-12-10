import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'

export const Dropdown = styled.div(
  ({ theme: providedTheme }) =>
    ({
      display: 'flex',
      position: 'fixed',
      backgroundColor: (providedTheme as Partial<typeof serenityTheme>).colors?.white,
      flexDirection: 'column',
      width: '160px',
      padding: '7px 16px',
      zIndex: 15,
      boxSizing: 'border-box',
      border: (providedTheme as Partial<typeof serenityTheme>).borders?.black,
      right: 32,
      top: 56,
    }) as const
)

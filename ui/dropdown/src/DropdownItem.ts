import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'

export const DropdownItem = styled.div(
  ({ theme: providedTheme }) =>
    ({
      margin: '9px 0',
      '& *': {
        display: 'flex',
        fontFamily: (providedTheme as Partial<typeof serenityTheme>).fonts?.primary,
        fontSize: (providedTheme as Partial<typeof serenityTheme>).fontSizes?.normal,
        fontWeight: (providedTheme as Partial<typeof serenityTheme>).fontWeights?.medium,
        color: (providedTheme as Partial<typeof serenityTheme>).colors?.stormdust,
        cursor: 'pointer',
        textDecoration: 'none',
        wordBreak: 'break-word',
        '&:hover': {
          color: (providedTheme as Partial<typeof serenityTheme>).colors?.stardust,
        },
      },
    }) as const
)

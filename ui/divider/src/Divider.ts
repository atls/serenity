import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import { ifProp }                      from 'styled-tools'

export interface DividerProps {
  vertical?: boolean
}

export const Divider = styled.div<DividerProps>(
  ({ theme: providedTheme }) => ({
    width: '100%',
    height: '1px',
    background: (providedTheme as Partial<typeof serenityTheme>).colors?.gallery,
  }),
  ifProp('vertical', {
    width: '1px',
    height: 'auto',
  })
)

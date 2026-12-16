import type { PropsWithChildren }                from 'react'

import { ThemeProvider as EmotionThemeProvider } from '@emotion/react'

import * as theme                                from './theme/index.js'

export const ThemeProvider = ({ children }: PropsWithChildren) => (
  <EmotionThemeProvider theme={theme}>{children}</EmotionThemeProvider>
)

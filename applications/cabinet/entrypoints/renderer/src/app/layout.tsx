import '@ui/theme/styles'
import '@ui/theme/fonts'
import './layout/global.css.js'

import type { ReactNode } from 'react'

import { cookies }        from 'next/headers'

export default async function RootLayout({ children }: { children: ReactNode }) {
  const theme = (await cookies()).get('serenity-theme')?.value
  return (
    <html lang='ru' data-theme={theme === 'light' || theme === 'dark' ? theme : undefined}>
      <body data-serenity-surface>{children}</body>
    </html>
  )
}

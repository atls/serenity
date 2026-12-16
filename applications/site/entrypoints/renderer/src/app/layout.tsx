import '@ui/theme/styles'
import '@ui/theme/fonts'

import type { ReactNode } from 'react'

import { cookies }        from 'next/headers'

export const metadata = { title: { default: 'Serenity', template: '%s | Serenity' } }

export default async function RootLayout({ children }: { children: ReactNode }) {
  const theme = (await cookies()).get('serenity-theme')?.value
  return (
    <html lang='ru' data-theme={theme === 'light' || theme === 'dark' ? theme : undefined}>
      <body data-serenity-surface style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  )
}

import '@serenity/theme/styles'
import type { ReactNode } from 'react'

import { cookies }        from 'next/headers'

import { Locale }         from './locale.js'
export default async function Layout({ children }: { children: ReactNode }) {
  const value = (await cookies()).get('serenity-theme')?.value
  const theme = value === 'light' || value === 'dark' ? value : undefined
  return (
    <html lang='ru' data-theme={theme}>
      <body>
        <Locale>{children}</Locale>
      </body>
    </html>
  )
}

import '@ui/theme/styles'
import '@ui/theme/fonts'
import type { ReactNode } from 'react'

import { cookies }        from 'next/headers'

import { Accounts }       from './accounts.js'
import { AuthLayout }     from './layout/view.js'

export const metadata = { robots: { index: false, follow: false } }

export default async function Layout({ children }: { children: ReactNode }) {
  const theme = (await cookies()).get('serenity-theme')?.value
  return (
    <html lang='ru' data-theme={theme === 'light' || theme === 'dark' ? theme : undefined}>
      <body data-serenity-surface>
        <Accounts>
          <AuthLayout>{children}</AuthLayout>
        </Accounts>
      </body>
    </html>
  )
}

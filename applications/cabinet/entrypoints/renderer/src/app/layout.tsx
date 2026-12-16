import '@ui/theme/styles'
import '@ui/theme/fonts'
import './layout/global.css.js'

import type { ReactNode } from 'react'

import { IntlProvider }   from 'react-intl'
import { cookies }        from 'next/headers'

import { locale }         from './intl.js'

export default async function RootLayout({ children }: { children: ReactNode }) {
  const theme = (await cookies()).get('serenity-theme')?.value
  return (
    <html lang={locale} data-theme={theme === 'light' || theme === 'dark' ? theme : undefined}>
      <body data-serenity-surface>
        <IntlProvider locale={locale} defaultLocale={locale}>
          {children}
        </IntlProvider>
      </body>
    </html>
  )
}

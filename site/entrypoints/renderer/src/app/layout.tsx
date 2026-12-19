import '@serenity/theme/styles'
import type { ReactNode } from 'react'

import { IntlProvider }   from 'react-intl'
import { cookies }        from 'next/headers'

import { Footer }         from '@serenity/ui/footer'
import { Box }            from '@serenity/ui/layout'
import { footerLinks }    from '@serenity/ui/footer'

import { shell }          from './styles.css.js'

export default async function Layout({ children }: { children: ReactNode }) {
  const locale = 'ru'
  const jar = await cookies()
  const value = jar.get('serenity-theme')?.value
  const theme = value === 'light' || value === 'dark' ? value : undefined
  return (
    <html lang={locale} data-theme={theme}>
      <body>
        <Box flexDirection='column' className={shell}>
          <IntlProvider locale={locale} defaultLocale='ru'>
            {children}
          </IntlProvider>
          <Footer links={footerLinks(process.env)} locale={locale} />
        </Box>
      </body>
    </html>
  )
}

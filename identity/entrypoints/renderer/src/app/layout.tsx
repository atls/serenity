import '@serenity/theme/styles'
import type { ReactNode } from 'react'

import { cookies }        from 'next/headers'

import { Locale }         from '@identity/client/account/locale'
import { Access }         from '@serenity/ui/access'
import { Footer }         from '@serenity/ui/footer'
import { origin }         from '@identity/client/account/origin'
import { footerLinks }    from '@serenity/ui/footer'

export default async function Layout({ children }: { children: ReactNode }) {
  const locale = 'ru'
  const jar = await cookies()
  const choice = jar.get('serenity-theme')?.value
  const theme = choice === 'dark' || choice === 'light' ? choice : undefined
  return (
    <html lang={locale} data-theme={theme}>
      <body>
        <Locale locale={locale}>
          <Access
            name={process.env.SERENITY_BRAND_NAME || 'Serenity'}
            site={origin(process.env, 'SERENITY_SITE_URL')}
            logo={process.env.SERENITY_LOGO_URL}
            dark={theme === 'dark'}
            footer={<Footer links={footerLinks(process.env)} locale={locale} />}
          >
            {children}
          </Access>
        </Locale>
      </body>
    </html>
  )
}

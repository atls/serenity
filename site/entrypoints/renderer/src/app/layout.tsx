import '@serenity/theme/styles'
import type { ReactNode } from 'react'

import { IntlProvider }   from 'react-intl'
import { cookies }        from 'next/headers'

import { Footer }         from '@serenity/ui/footer'
import { Box }            from '@serenity/ui/layout'
import { Main }           from '@serenity/ui/layout'
import { footerLinks }    from '@serenity/ui/footer'

import { Menu }           from '../navigation/menu.js'
import { Session }        from './session.js'
import { storefront }     from './request.js'
import { shell }          from './styles.css.js'
import { content }        from './styles.css.js'

export default async function Layout({ children }: { children: ReactNode }) {
  const locale = 'ru'
  const [jar, { options, user, me }] = await Promise.all([cookies(), storefront()])
  const value = jar.get('serenity-theme')?.value
  const theme = value === 'light' || value === 'dark' ? value : undefined
  const { links, apolloUrl, credentials } = options
  return (
    <html lang={locale} data-theme={theme}>
      <body>
        <Box flexDirection='column' className={shell}>
          <IntlProvider locale={locale} defaultLocale='ru'>
            <Session key={user} user={user} me={me} apolloUrl={apolloUrl} credentials={credentials}>
              <Menu
                links={links}
                me={me}
                brand={process.env.SERENITY_BRAND_NAME || 'Serenity'}
                logo={process.env.SERENITY_LOGO_URL}
              />
              <Main className={content}>{children}</Main>
            </Session>
          </IntlProvider>
          <Footer links={footerLinks(process.env)} locale={locale} />
        </Box>
      </body>
    </html>
  )
}

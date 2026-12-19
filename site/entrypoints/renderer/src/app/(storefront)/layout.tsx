import type { ReactNode } from 'react'

import { Main }           from '@serenity/ui/layout'
import { Menu }           from '@site/renderer-entrypoint/navigation/menu'
import { storefront }     from '@site/renderer-entrypoint/request'

import { Session }        from '../session.js'
import { content }        from '../styles.css.js'

export default async function Layout({ children }: { children: ReactNode }) {
  const { options, user, me } = await storefront()
  const { links, apolloUrl, credentials } = options
  return (
    <Session key={user} user={user} me={me} apolloUrl={apolloUrl} credentials={credentials}>
      <Menu
        links={links}
        me={me}
        brand={process.env.SERENITY_BRAND_NAME || 'Serenity'}
        logo={process.env.SERENITY_LOGO_URL}
      />
      <Main className={content}>{children}</Main>
    </Session>
  )
}

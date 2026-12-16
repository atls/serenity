import type { NavigationLinks } from './links.js'

import { useIntl }              from 'react-intl'
import React                    from 'react'

import { useDrawer }            from '@ui/drawer'

import { Navigation }           from './view.js'
import { useProfile }           from './hook/hook.js'

export function Menu({ links }: { links: NavigationLinks }) {
  const menu = useDrawer('menu')
  const catalog = useDrawer('catalog')
  const intl = useIntl()
  const profile = useProfile()

  return (
    <Navigation
      intl={intl}
      profile={profile}
      visibleMenu={menu.visible}
      openMenu={menu.open}
      closeMenu={menu.close}
      visibleCatalog={catalog.visible}
      openCatalog={catalog.open}
      closeCatalog={catalog.close}
      links={links}
    />
  )
}

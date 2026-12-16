import type { NavigationActions } from './navigation.interfaces.js'

import { useUser }                from '@atls/react-user'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { useDrawer }              from '@ui/drawer'

import { Navigation }             from './Navigation.js'
import { useProfile }             from './model/useProfile.js'

const NavigationContent = ({
  profile,
  ...actions
}: NavigationActions & { profile: ReturnType<typeof useProfile> }) => {
  const { visible: visibleMenu, open: openMenu, close: closeMenu } = useDrawer('menu')
  const { visible: visibleCatalog, open: openCatalog, close: closeCatalog } = useDrawer('catalog')

  const intl = useIntl()

  return (
    <Navigation
      {...actions}
      intl={intl}
      profile={profile}
      visibleMenu={visibleMenu}
      openMenu={openMenu}
      closeMenu={closeMenu}
      visibleCatalog={visibleCatalog}
      openCatalog={openCatalog}
      closeCatalog={closeCatalog}
    />
  )
}

const MemberNavigation = (actions: NavigationActions) => (
  <NavigationContent {...actions} profile={useProfile()} />
)

const NavigationFragment = (actions: NavigationActions) => {
  const user: unknown = useUser()
  return typeof user === 'string' && user.length > 0 ? (
    <MemberNavigation {...actions} />
  ) : (
    <NavigationContent {...actions} profile={{}} />
  )
}

export default NavigationFragment

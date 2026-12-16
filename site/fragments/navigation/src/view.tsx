import type { AccountActionsProps } from './actions.js'
import type { NavigationProfile }   from './hook/hook.js'

import { usePathname }              from 'next/navigation.js'
import React                        from 'react'

import { Chat }                     from '@collaboration/client/discussion/chat'
import { Mark }                     from '@serenity/ui/brand'
import { Button }                   from '@serenity/ui/button'
import { Header }                   from '@serenity/ui/layout'
import { Nav }                      from '@serenity/ui/layout'
import { Box }                      from '@serenity/ui/layout'
import { Link }                     from '@serenity/ui/link'
import { Text }                     from '@serenity/ui/text'
import { ArrowDownIcon }            from '@ui/icons'

import * as styles                  from './styles.css.js'
import { AccountActions }           from './actions.js'
import { Drawer }                   from './drawer.js'
import { Profile }                  from './profile.js'
import messages                     from './locales/messages.js'

interface NavigationProps extends Omit<AccountActionsProps, 'type'> {
  profile?: NavigationProfile
  visibleMenu: boolean
  visibleCatalog: boolean
  openMenu: () => void
  closeMenu: () => void
  openCatalog: () => void
  closeCatalog: () => void
  onLogin: () => void
}

export const Navigation = ({
  intl,
  profile,
  visibleMenu,
  openMenu,
  closeMenu,
  visibleCatalog,
  openCatalog,
  closeCatalog,
  onLogin,
  ...actions
}: NavigationProps) => {
  const pathname = usePathname()
  const toggleMenu = visibleMenu ? closeMenu : openMenu
  const account = profile && <AccountActions intl={intl} type={profile.type} {...actions} />

  return (
    <>
      <Header className={styles.bar}>
        <Link href='/' onClick={closeCatalog}>
          <Mark />
        </Link>
        <Nav className={styles.destinations}>
          <Button
            selected={visibleCatalog}
            aria-expanded={visibleCatalog}
            trailingAddon={<ArrowDownIcon color='currentColor' />}
            onClick={visibleCatalog ? closeCatalog : openCatalog}
          >
            {intl.formatMessage(messages.catalog)}
          </Button>
          <Link
            className={styles.destination}
            href='/specialists'
            aria-current={pathname === '/specialists' ? 'page' : undefined}
            onClick={closeCatalog}
          >
            {intl.formatMessage(messages.specialists)}
          </Link>
          <Link
            className={styles.destination}
            href='/projects'
            aria-current={pathname === '/projects' ? 'page' : undefined}
            onClick={closeCatalog}
          >
            {intl.formatMessage(messages.orders)}
          </Link>
        </Nav>
        <Box className={styles.account}>
          {profile ? (
            <Profile name={profile.name} photo={profile.photo} intl={intl}>
              {account}
            </Profile>
          ) : (
            <Button selected onClick={onLogin}>
              {intl.formatMessage(messages.login)}
            </Button>
          )}
          <Button
            selected
            shape={styles.square}
            aria-expanded={visibleMenu || visibleCatalog}
            aria-label={intl.formatMessage(messages.menu)}
            onClick={visibleCatalog ? closeCatalog : toggleMenu}
          >
            <Text display='block' aria-hidden='true' className={styles.bars} />
          </Button>
        </Box>
      </Header>
      <Drawer intl={intl} visible={visibleMenu} onClose={closeMenu} onOpenCatalog={openCatalog}>
        {account ?? (
          <Button selected onClick={onLogin}>
            {intl.formatMessage(messages.login)}
          </Button>
        )}
      </Drawer>
      {(profile?.type === 'customer' || profile?.account?.type === 'pro') && <Chat />}
    </>
  )
}

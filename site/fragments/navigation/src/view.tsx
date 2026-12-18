import type { ComponentType }             from 'react'
import type { PropsWithChildren }         from 'react'

import type { View as Props }             from './interfaces/view.js'

import { WithUser as BaseWithUser }       from '@atls/react-user'
import { WithoutUser as BaseWithoutUser } from '@atls/react-user'
import React                              from 'react'

import { Brand }                          from '@serenity/ui/brand'
import { Button }                         from '@serenity/ui/button'
import { MenuToggle }                     from '@serenity/ui/button'
import { Header }                         from '@serenity/ui/layout'
import { Nav }                            from '@serenity/ui/layout'
import { Box }                            from '@serenity/ui/layout'
import { Link }                           from '@serenity/ui/link'
import { ThemeSwitch }                    from '@serenity/ui/theme-switch'
import { Condition }                      from '@ui/condition'
import { DrawerProvider }                 from '@ui/drawer'
import { quiet }                          from '@serenity/ui/button'

import { Drawer }                         from './drawer.js'
import { Profile }                        from './profile.js'
import { header }                         from './styles.css.js'
import { group }                          from './styles.css.js'
import { right }                          from './styles.css.js'
import { plain }                          from './styles.css.js'
import { join }                           from './styles.css.js'
import { catalog }                        from './styles.css.js'
import { mobile }                         from './styles.css.js'
import messages                           from './locales/messages.js'

const WithUser = BaseWithUser as ComponentType<PropsWithChildren>
const WithoutUser = BaseWithoutUser as ComponentType<PropsWithChildren>

export const Navigation = ({
  intl,
  profile,
  visibleMenu,
  openMenu,
  closeMenu,
  visibleCatalog,
  openCatalog,
  closeCatalog,
  menu,
}: Props) => (
  <DrawerProvider>
    <Header className={header}>
      <Brand name={menu.brand ?? 'Serenity'} href='/' compact logo={menu.logo} />
      <Nav className={group}>
        <Button
          shape={catalog}
          appearance={quiet}
          aria-expanded={visibleCatalog}
          onClick={visibleCatalog ? closeCatalog : openCatalog}
        >
          {intl.formatMessage(messages.catalog)}
        </Button>
        <Link className={plain} href='/specialists'>
          {intl.formatMessage(messages.specialists)}
        </Link>
        <Link className={plain} href='/projects'>
          {intl.formatMessage(messages.orders)}
        </Link>
      </Nav>
      <Box className={right}>
        <ThemeSwitch />
        <WithUser>
          <Profile {...profile} intl={intl} menu={menu} />
        </WithUser>
        <WithoutUser>
          <Link className={plain} href={menu.loginUrl}>
            {intl.formatMessage(messages.login)}
          </Link>
          <Box className={group}>
            <Link className={join} variant='standalone' href={menu.registrationUrl}>
              {intl.formatMessage(messages.register)}
            </Link>
          </Box>
        </WithoutUser>
        <Box className={mobile}>
          <MenuToggle active={visibleMenu} onOpen={openMenu} onClose={closeMenu} />
        </Box>
      </Box>
    </Header>
    <Drawer
      {...profile}
      intl={intl}
      visible={visibleMenu}
      menu={menu}
      onClose={closeMenu}
      onOpenCatalog={openCatalog}
    />
    <Condition match={profile.type === 'customer' || profile.account?.type === 'pro'}>
      {menu.chat}
    </Condition>
  </DrawerProvider>
)

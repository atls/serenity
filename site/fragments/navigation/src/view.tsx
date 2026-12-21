import type { ComponentType }             from 'react'
import type { PropsWithChildren }         from 'react'

import type { View as Props }             from './interfaces/view.js'

import { WithUser as BaseWithUser }       from '@atls/react-user'
import { WithoutUser as BaseWithoutUser } from '@atls/react-user'
import React                              from 'react'

import { Catalog }                        from '@catalog/client/category/catalog'
import { Brand }                          from '@serenity/ui/brand'
import { Button }                         from '@serenity/ui/button'
import { MenuToggle }                     from '@serenity/ui/button'
import { Header }                         from '@serenity/ui/layout'
import { Nav }                            from '@serenity/ui/layout'
import { Box }                            from '@serenity/ui/layout'
import { Link }                           from '@serenity/ui/link'
import { Portrait }                       from '@serenity/ui/portrait'
import { ThemeSwitch }                    from '@serenity/ui/theme-switch'
import { Condition }                      from '@ui/condition'
import { quiet }                          from '@serenity/ui/button'
import { navigationAction }               from '@serenity/ui/link'

import { Drawer }                         from './drawer.js'
import { account }                        from './styles.css.js'
import { header }                         from './styles.css.js'
import { group }                          from './styles.css.js'
import { links }                          from './styles.css.js'
import { right }                          from './styles.css.js'
import { plain }                          from './styles.css.js'
import { login }                          from './styles.css.js'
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
  <Header data-navigation='' className={header}>
    <Brand name={menu.brand ?? 'Serenity'} href='/' compact logo={menu.logo} onClick={closeMenu} />
    <Nav className={links}>
      <Button
        shape={catalog}
        appearance={navigationAction}
        aria-expanded={visibleCatalog}
        onClick={visibleCatalog ? closeCatalog : openCatalog}
      >
        {intl.formatMessage(messages.catalog)}
      </Button>
      <Link className={plain} href='/specialists' onClick={closeMenu}>
        {intl.formatMessage(messages.specialists)}
      </Link>
      <Link className={plain} href='/projects' onClick={closeMenu}>
        {intl.formatMessage(messages.orders)}
      </Link>
    </Nav>
    <Box className={right}>
      <WithUser>
        <Box className={group}>
          <Condition value={profile.type === 'customer' ? menu.projectsUrl : null}>
            {(href) => (
              <Link className={plain} href={href}>
                {intl.formatMessage(messages.myProjects)}
              </Link>
            )}
          </Condition>
          <Condition value={profile.type === 'specialist' ? menu.repliesUrl : null}>
            {(href) => (
              <Link className={plain} href={href}>
                {intl.formatMessage(messages.myReplies)}
              </Link>
            )}
          </Condition>
          <Button
            type='button'
            shape={account}
            appearance={quiet}
            aria-expanded={visibleMenu}
            aria-label={profile.name || intl.formatMessage(messages.settings)}
            onClick={visibleMenu ? closeMenu : openMenu}
          >
            <Portrait size={32} name={profile.name ?? ''} url={profile.photo?.url} />
            {profile.name}
          </Button>
        </Box>
      </WithUser>
      <WithoutUser>
        <Link className={login} action='primary' variant='standalone' href={menu.loginUrl}>
          {intl.formatMessage(messages.login)}
        </Link>
      </WithoutUser>
      <Box className={mobile}>
        <MenuToggle
          active={visibleMenu || visibleCatalog}
          onOpen={openMenu}
          onClose={visibleCatalog ? closeCatalog : closeMenu}
        />
      </Box>
    </Box>
    <ThemeSwitch orbit='compact' />

    <Drawer
      signedIn={profile.signedIn}
      type={profile.type}
      intl={intl}
      visible={visibleMenu}
      menu={menu}
      onClose={closeMenu}
      onOpenCatalog={openCatalog}
    />
    <Catalog visible={visibleCatalog} close={closeCatalog} />
  </Header>
)

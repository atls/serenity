import type { ComponentType }             from 'react'
import type { PropsWithChildren }         from 'react'

import type { View as Props }             from './interfaces/view.js'

import { Link as NavLink }                from '@atls-ui-parts/link'
import { WithUser as BaseWithUser }       from '@atls/react-user'
import { WithoutUser as BaseWithoutUser } from '@atls/react-user'
import React                              from 'react'

import { Link }                           from '@serenity/ui/routing'
import { Button }                         from '@ui/button'
import { Condition }                      from '@ui/condition'
import { DrawerProvider }                 from '@ui/drawer'
import { Hamburger }                      from '@ui/hamburger'
import { ArrowDownIcon }                  from '@ui/icons'
import { LogoIcon }                       from '@ui/icons'
import { Layout }                         from '@ui/layout'
import { Row }                            from '@ui/layout'
import { Navigation as UINavigation }     from '@ui/navigation'

import { Drawer }                         from './drawer.js'
import { Profile }                        from './profile.js'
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
    <UINavigation>
      <Layout flexBasis={32} />
      <Layout alignItems='center'>
        <Link href='/'>
          <LogoIcon width={52} height={20} />
        </Link>
      </Layout>
      <Layout flexGrow={1}>
        <Row display={['none', 'flex']}>
          <Layout flexBasis={68} />
          <Layout alignItems='center'>
            <Button
              color={visibleCatalog ? 'whiteBlack' : 'chicago'}
              fontWeight='bold'
              borderRadius='large'
              onClick={() => {
                if (visibleCatalog) closeCatalog()
                else openCatalog()
              }}
            >
              {intl.formatMessage(messages.catalog)}
              <ArrowDownIcon color='currentColor' />
            </Button>
          </Layout>
          <Layout flexBasis={32} />
          <Layout>
            <NavLink icon={false} href='/specialists'>
              {intl.formatMessage(messages.specialists)}
            </NavLink>
          </Layout>
          <Layout flexBasis={32} />
          <Layout>
            <NavLink icon={false} href='/projects'>
              {intl.formatMessage(messages.orders)}
            </NavLink>
          </Layout>
        </Row>
      </Layout>
      <Layout display={['none', 'flex']} flexGrow={[0, 1]}>
        <WithUser>
          <Profile {...profile} intl={intl} menu={menu} />
        </WithUser>
      </Layout>
      <Layout>
        <WithoutUser>
          <NavLink icon={false} href={menu.loginUrl}>
            {intl.formatMessage(messages.login)}
          </NavLink>
        </WithoutUser>
      </Layout>
      <Layout flexBasis={[24, 32, 32]} />
      <Layout display={['flex', 'none']}>
        <Hamburger active={visibleMenu} onOpen={openMenu} onClose={closeMenu} />
      </Layout>
    </UINavigation>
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

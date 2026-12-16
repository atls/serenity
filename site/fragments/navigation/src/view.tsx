import type { ComponentType }             from 'react'
import type { PropsWithChildren }         from 'react'

import type { AccountActions }            from './actions.js'
import type { NavigationProfile }         from './hook/hook.js'

import { WithUser as BaseWithUser }       from '@atls/react-user'
import { WithoutUser as BaseWithoutUser } from '@atls/react-user'
import React                              from 'react'

import { Chat }                           from '@collaboration/client/discussion/chat'
import { Button }                         from '@ui/button'
import { Condition }                      from '@ui/condition'
import { DrawerProvider }                 from '@ui/drawer'
import { Hamburger }                      from '@ui/hamburger'
import { ArrowDownIcon }                  from '@ui/icons'
import { LogoIcon }                       from '@ui/icons'
import { Layout }                         from '@ui/layout'
import { Row }                            from '@ui/layout'
import { NavLink as BaseNavLink }         from '@ui/link'
import { NextLink as Link }               from '@ui/link'
import { NextNavLink as NavLink }         from '@ui/link'
import { Navigation as UINavigation }     from '@ui/navigation'

import { Drawer }                         from './drawer.js'
import { Profile }                        from './profile.js'
import messages                           from './locales/messages.js'

const WithUser = BaseWithUser as ComponentType<PropsWithChildren>
const WithoutUser = BaseWithoutUser as ComponentType<PropsWithChildren>

interface NavigationProps extends AccountActions {
  profile: NavigationProfile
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
  onLogout,
  onOpenSettings,
  onOpenPortfolio,
  onOpenSubscription,
  onOpenMyProjects,
  onOpenNewMyProjects,
  onOpenMyReplies,
}: NavigationProps) => (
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
            <NavLink href='/specialists'>{intl.formatMessage(messages.specialists)}</NavLink>
          </Layout>
          <Layout flexBasis={32} />
          <Layout>
            <NavLink href='/projects'>{intl.formatMessage(messages.orders)}</NavLink>
          </Layout>
        </Row>
      </Layout>
      <Layout display={['none', 'flex']} flexGrow={[0, 1]}>
        <WithUser>
          <Profile
            {...profile}
            intl={intl}
            onLogout={onLogout}
            onOpenSettings={onOpenSettings}
            onOpenPortfolio={onOpenPortfolio}
            onOpenSubscription={onOpenSubscription}
            onOpenMyProjects={onOpenMyProjects}
            onOpenNewMyProjects={onOpenNewMyProjects}
            onOpenMyReplies={onOpenMyReplies}
          />
        </WithUser>
      </Layout>
      <Layout>
        <WithoutUser>
          <BaseNavLink onClick={onLogin}>{intl.formatMessage(messages.login)}</BaseNavLink>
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
      onClose={closeMenu}
      onOpenCatalog={openCatalog}
      onLogout={onLogout}
      onLogin={onLogin}
      onOpenSettings={onOpenSettings}
      onOpenPortfolio={onOpenPortfolio}
      onOpenSubscription={onOpenSubscription}
      onOpenMyProjects={onOpenMyProjects}
      onOpenNewMyProjects={onOpenNewMyProjects}
      onOpenMyReplies={onOpenMyReplies}
    />
    <Condition match={profile.type === 'customer' || profile.account?.type === 'pro'}>
      <Chat />
    </Condition>
  </DrawerProvider>
)

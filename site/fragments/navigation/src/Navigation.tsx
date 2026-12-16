import type { ComponentType }             from 'react'
import type { PropsWithChildren }         from 'react'

import type { NavigationProps }           from './navigation.interfaces.js'

import { WithUser as BaseWithUser }       from '@atls/react-user'
import { WithoutUser as BaseWithoutUser } from '@atls/react-user'
import React                              from 'react'

import { Chat }                           from '@collaboration/client/discussion/chat'
import { Mark }                           from '@serenity/ui/brand'
import { Button }                         from '@serenity/ui/button'
import { Text }                           from '@serenity/ui/text'
import { DrawerProvider }                 from '@ui/drawer'
import { ArrowDownIcon }                  from '@ui/icons'
import { Layout }                         from '@ui/layout'
import { Row }                            from '@ui/layout'
import { NextLink as Link }               from '@ui/link'
import { NextNavLink as NavLink }         from '@ui/link'
import { Navigation as UINavigation }     from '@ui/navigation'

import { Drawer }                         from './Drawer.js'
import { Profile }                        from './Profile.js'
import { bars }                           from './styles.css.js'
import { square }                         from './styles.css.js'
import messages                           from './messages.js'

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
        <Link href='/' fontSize='2px'>
          <Mark />
        </Link>
      </Layout>
      <Layout flexGrow={1}>
        <Row display={['none', 'flex']}>
          <Layout flexBasis={68} />
          <Layout alignItems='center'>
            <Button
              selected={visibleCatalog}
              aria-expanded={visibleCatalog}
              trailingAddon={<ArrowDownIcon color='currentColor' />}
              onClick={() => {
                if (visibleCatalog) closeCatalog()
                else openCatalog()
              }}
            >
              {intl.formatMessage(messages.catalog)}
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
      <Layout alignItems='center'>
        <WithoutUser>
          <Button selected onClick={onLogin}>
            {intl.formatMessage(messages.login)}
          </Button>
        </WithoutUser>
      </Layout>
      <Layout flexBasis={[24, 32, 32]} />
      <Layout display={['flex', 'none']} alignItems='center'>
        <Button
          selected
          shape={square}
          aria-expanded={visibleMenu}
          aria-label={intl.formatMessage({
            id: '@site/navigation-fragment.menu',
            defaultMessage: 'Меню',
          })}
          onClick={visibleMenu ? closeMenu : openMenu}
        >
          <Text display='block' aria-hidden='true' className={bars} />
        </Button>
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
    {(profile.type === 'customer' || profile.account?.type === 'pro') && <Chat />}
  </DrawerProvider>
)

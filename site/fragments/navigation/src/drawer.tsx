import type { ComponentType }             from 'react'
import type { PropsWithChildren }         from 'react'
import type { IntlShape }                 from 'react-intl'

import type { MenuProps }                 from './props.js'

import { WithUser as BaseWithUser }       from '@atls/react-user'
import { WithoutUser as BaseWithoutUser } from '@atls/react-user'
import React                              from 'react'

import { Condition }                      from '@ui/condition'
import { Item }                           from '@ui/drawer'
import { Drawer as UIDrawer }             from '@ui/drawer'
import { ArrowRightIcon }                 from '@ui/icons'
import { LogoIcon }                       from '@ui/icons'
import { Column }                         from '@ui/layout'
import { Layout }                         from '@ui/layout'
import { NextLink as Link }               from '@ui/link'

import messages                           from './locales/messages.js'

const WithUser = BaseWithUser as ComponentType<PropsWithChildren>
const WithoutUser = BaseWithoutUser as ComponentType<PropsWithChildren>

interface DrawerProps {
  intl: IntlShape
  menu: MenuProps
  type?: string
  visible: boolean
  onClose: () => void
  onOpenCatalog: () => void
}

export const Drawer = ({ intl, type, visible, onClose, onOpenCatalog, menu }: DrawerProps) => (
  <UIDrawer visible={visible} onClose={onClose}>
    <Column pt={20}>
      <Layout pl={20}>
        <Link href='/'>
          <LogoIcon width={104} height={40} color='dimgray' />
        </Link>
      </Layout>
      <Layout flexBasis={20} />
      <Layout>
        <Item
          icon={<ArrowRightIcon color='stormdust' />}
          onClick={() => {
            onClose()
            onOpenCatalog()
          }}
        >
          {intl.formatMessage(messages.catalog)}
        </Item>
      </Layout>
      <Layout>
        <Item href='/specialists'>{intl.formatMessage(messages.specialists)}</Item>
      </Layout>
      <Layout>
        <Item href='/projects'>{intl.formatMessage(messages.orders)}</Item>
      </Layout>
      <WithUser>
        <Condition match={type === 'specialist' && Boolean(menu.onOpenMyReplies)}>
          <Layout>
            <Item onClick={menu.onOpenMyReplies}>{intl.formatMessage(messages.myReplies)}</Item>
          </Layout>
        </Condition>
        <Condition match={type === 'specialist' && Boolean(menu.onOpenPortfolio)}>
          <Layout>
            <Item onClick={menu.onOpenPortfolio}>{intl.formatMessage(messages.portfolio)}</Item>
          </Layout>
        </Condition>
        <Condition match={type === 'customer' && Boolean(menu.onOpenMyProjects)}>
          <Layout>
            <Item onClick={menu.onOpenMyProjects}>{intl.formatMessage(messages.myProjects)}</Item>
          </Layout>
        </Condition>
        <Condition match={type === 'customer' && Boolean(menu.onOpenNewMyProjects)}>
          <Layout>
            <Item onClick={menu.onOpenNewMyProjects}>
              {intl.formatMessage(messages.newMyProjects)}
            </Item>
          </Layout>
        </Condition>
        <Layout>
          <Item onClick={menu.onOpenSettings}>{intl.formatMessage(messages.settings)}</Item>
        </Layout>
      </WithUser>
      <Layout>
        <WithUser>
          <Item onClick={menu.onLogout}>{intl.formatMessage(messages.logout)}</Item>
        </WithUser>
        <WithoutUser>
          <Item onClick={menu.onLogin}>{intl.formatMessage(messages.login)}</Item>
        </WithoutUser>
      </Layout>
    </Column>
  </UIDrawer>
)

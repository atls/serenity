import type { ComponentType }             from 'react'
import type { PropsWithChildren }         from 'react'

import type { Drawer as Props }           from './interfaces/drawer.js'

import { WithUser as BaseWithUser }       from '@atls/react-user'
import { WithoutUser as BaseWithoutUser } from '@atls/react-user'
import React                              from 'react'

import { Brand }                          from '@serenity/ui/brand'
import { Condition }                      from '@ui/condition'
import { Item }                           from '@ui/drawer'
import { Drawer as UIDrawer }             from '@ui/drawer'
import { ArrowRightIcon }                 from '@ui/icons'
import { Column }                         from '@ui/layout'
import { Layout }                         from '@ui/layout'

import { Logout }                         from './logout.js'
import messages                           from './locales/messages.js'

const WithUser = BaseWithUser as ComponentType<PropsWithChildren>
const WithoutUser = BaseWithoutUser as ComponentType<PropsWithChildren>

export const Drawer = ({ intl, type, visible, onClose, onOpenCatalog, menu }: Props) => (
  <UIDrawer visible={visible} onClose={onClose}>
    <Column pt={20}>
      <Layout pl={20}>
        <Brand name={menu.brand ?? 'Serenity'} href='/' logo={menu.logo} />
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
        <Condition match={type === 'specialist' && Boolean(menu.repliesUrl)}>
          <Layout>
            <Item href={menu.repliesUrl}>{intl.formatMessage(messages.myReplies)}</Item>
          </Layout>
        </Condition>
        <Condition match={type === 'specialist' && Boolean(menu.portfolioUrl)}>
          <Layout>
            <Item href={menu.portfolioUrl}>{intl.formatMessage(messages.portfolio)}</Item>
          </Layout>
        </Condition>
        <Condition match={type === 'customer' && Boolean(menu.projectsUrl)}>
          <Layout>
            <Item href={menu.projectsUrl}>{intl.formatMessage(messages.myProjects)}</Item>
          </Layout>
        </Condition>
        <Condition match={type === 'customer' && Boolean(menu.newProjectUrl)}>
          <Layout>
            <Item href={menu.newProjectUrl}>{intl.formatMessage(messages.newMyProjects)}</Item>
          </Layout>
        </Condition>
        <Layout>
          <Item href={menu.settingsUrl}>{intl.formatMessage(messages.settings)}</Item>
        </Layout>
      </WithUser>
      <Layout>
        <WithUser>
          <Logout action={menu.logoutUrl}>{intl.formatMessage(messages.logout)}</Logout>
        </WithUser>
        <WithoutUser>
          <Item href={menu.loginUrl}>{intl.formatMessage(messages.login)}</Item>
        </WithoutUser>
      </Layout>
      <WithoutUser>
        <Layout>
          <Item href={menu.registrationUrl}>{intl.formatMessage(messages.register)}</Item>
        </Layout>
      </WithoutUser>
    </Column>
  </UIDrawer>
)

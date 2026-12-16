import type { ComponentType }             from 'react'
import type { PropsWithChildren }         from 'react'

import type { DrawerProps }               from './navigation.interfaces.js'

import { WithUser as BaseWithUser }       from '@atls/react-user'
import { WithoutUser as BaseWithoutUser } from '@atls/react-user'
import { useQuery }                       from '@apollo/client/react'
import React                              from 'react'

import { CatalogCategoriesDocument }      from '@serenity/api/serenity/public'
import { Mark }                           from '@serenity/ui/brand'
import { Button }                         from '@serenity/ui/button'
import { Drawer as UIDrawer }             from '@ui/drawer'
import { Layout }                         from '@ui/layout'
import { NextLink as Link }               from '@ui/link'

import { panel }                          from './drawer.css.js'
import messages                           from './messages.js'

const WithUser = BaseWithUser as ComponentType<PropsWithChildren>
const WithoutUser = BaseWithoutUser as ComponentType<PropsWithChildren>

function Categories({ intl }: { intl: DrawerProps['intl'] }) {
  const { data } = useQuery(CatalogCategoriesDocument)
  const groups = data?.categoryGroups.rows.filter((group) => group.children.length)
  if (!groups?.length) return null
  return (
    <details>
      <summary>{intl.formatMessage(messages.catalog)}</summary>
      {groups.map((group) => (
        <details key={group.id}>
          <summary>{group.name}</summary>
          {group.children.map((category) => (
            <a key={category.id} href={`/specialists?catId=${encodeURIComponent(category.id)}`}>
              {category.name}
            </a>
          ))}
        </details>
      ))}
    </details>
  )
}

export const Drawer = ({ intl, visible, onClose, onLogin, settings, logout }: DrawerProps) => (
  <UIDrawer visible={visible} onClose={onClose}>
    <nav className={panel}>
      <Layout px={20} alignItems='center' justifyContent='space-between'>
        <Link href='/'>
          <Mark />
        </Link>
        <Button
          selected
          type='button'
          aria-label={intl.formatMessage({
            id: '@site/navigation-fragment.close',
            defaultMessage: 'Закрыть меню',
          })}
          onClick={onClose}
        >
          ×
        </Button>
      </Layout>
      <Layout flexBasis={20} />
      {visible && <Categories intl={intl} />}
      <a href='/specialists'>{intl.formatMessage(messages.specialists)}</a>
      <a href='/projects'>{intl.formatMessage(messages.orders)}</a>
      <WithUser>
        <a href={settings}>{intl.formatMessage(messages.settings)}</a>
        <a href={logout}>{intl.formatMessage(messages.logout)}</a>
      </WithUser>
      <WithoutUser>
        <Layout p={20}>
          <Button fullWidth type='button' onClick={onLogin}>
            {intl.formatMessage(messages.login)}
          </Button>
        </Layout>
      </WithoutUser>
    </nav>
  </UIDrawer>
)

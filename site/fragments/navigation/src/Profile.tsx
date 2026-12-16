import type { ProfileProps } from './navigation.interfaces.js'

import React                 from 'react'

import { Button }            from '@serenity/ui/button'
import { Avatar }            from '@ui/avatar'
import { Dropdown }          from '@ui/dropdown'
import { DropdownItem }      from '@ui/dropdown'
import { DropdownTrigger }   from '@ui/dropdown'
import { ArrowDownIcon }     from '@ui/icons'
import { Layout }            from '@ui/layout'
import { Row }               from '@ui/layout'

import messages              from './messages.js'

export const Profile = ({ intl, photo, name, settings, logout }: ProfileProps) => (
  <Row justifyContent='flex-end'>
    <Layout>
      <DropdownTrigger
        menu={
          <Dropdown>
            <DropdownItem>
              <a href={settings}>{intl.formatMessage(messages.settings)}</a>
            </DropdownItem>
            <DropdownItem>
              <a href={logout}>{intl.formatMessage(messages.logout)}</a>
            </DropdownItem>
          </Dropdown>
        }
      >
        <Button
          selected
          type='button'
          aria-label={name || intl.formatMessage(messages.settings)}
          trailingAddon={<ArrowDownIcon color='currentColor' width={12} />}
        >
          <Avatar width={32} height={32} color='alto' src={photo?.url} />
          {name}
        </Button>
      </DropdownTrigger>
    </Layout>
  </Row>
)

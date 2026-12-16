import type { IntlShape }         from 'react-intl'

import type { MenuProps }         from './props.js'
import type { useProfile }        from './hook/hook.js'

import React                      from 'react'

import { Avatar }                 from '@ui/avatar'
import { Button }                 from '@ui/button'
import { Condition }              from '@ui/condition'
import { Dropdown }               from '@ui/dropdown'
import { DropdownItem }           from '@ui/dropdown'
import { DropdownTrigger }        from '@ui/dropdown'
import { ArrowDownIcon }          from '@ui/icons'
import { Layout }                 from '@ui/layout'
import { Row }                    from '@ui/layout'
import { NavLink as BaseNavLink } from '@ui/link'
import { Text }                   from '@ui/text'

import messages                   from './locales/messages.js'

type ProfileProps = ReturnType<typeof useProfile> & {
  intl: IntlShape
  menu: MenuProps
}

export const Profile = ({ intl, type, photo, name, menu }: ProfileProps) => (
  <Row justifyContent='flex-end'>
    <Condition match={type === 'specialist' && Boolean(menu.onOpenMyReplies)}>
      <Layout flexBasis={20} />
      <Layout display={['none', 'none', 'flex']}>
        <BaseNavLink onClick={menu.onOpenMyReplies}>
          {intl.formatMessage(messages.myReplies)}
        </BaseNavLink>
      </Layout>
      <Layout flexBasis={[0, 0, 24]} />
    </Condition>
    <Condition match={type === 'customer' && Boolean(menu.onOpenMyProjects)}>
      <Layout flexBasis={20} />
      <Layout display={['none', 'none', 'flex']}>
        <BaseNavLink onClick={menu.onOpenMyProjects}>
          {intl.formatMessage(messages.myProjects)}
        </BaseNavLink>
      </Layout>
    </Condition>
    <Condition match={type === 'customer' && Boolean(menu.onOpenNewMyProjects)}>
      <Layout flexBasis={[0, 0, 32]} />
      <Layout alignItems='center' display={['none', 'none', 'flex']}>
        <Button
          color='chicago'
          size='small'
          fontWeight='bold'
          borderRadius='large'
          onClick={menu.onOpenNewMyProjects}
        >
          {intl.formatMessage(messages.newMyProjects)}
        </Button>
      </Layout>
      <Layout flexBasis={[0, 0, 24]} />
    </Condition>
    <Layout>
      <DropdownTrigger
        menu={
          <Dropdown>
            <Condition match={type === 'specialist' && Boolean(menu.onOpenPortfolio)}>
              <DropdownItem onClick={menu.onOpenPortfolio}>
                <Text>{intl.formatMessage(messages.portfolio)}</Text>
              </DropdownItem>
            </Condition>
            <DropdownItem onClick={menu.onOpenSettings}>
              <Text>{intl.formatMessage(messages.settings)}</Text>
            </DropdownItem>
            <DropdownItem onClick={menu.onLogout}>
              <Text>{intl.formatMessage(messages.logout)}</Text>
            </DropdownItem>
          </Dropdown>
        }
      >
        <Row>
          <Layout alignItems='center'>
            <Avatar width={36} height={36} color='alto' src={photo?.url} />
          </Layout>
          <Layout px={12} alignItems='center'>
            <Text color='white' fontWeight='semiBold' fontSize='tiny'>
              {name}
            </Text>
          </Layout>
          <Layout alignItems='center'>
            <ArrowDownIcon color='white' width={12} />
          </Layout>
        </Row>
      </DropdownTrigger>
    </Layout>
  </Row>
)

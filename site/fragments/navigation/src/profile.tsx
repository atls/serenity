import type { AccountActions }    from './actions.js'
import type { NavigationProfile } from './hook/hook.js'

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

type ProfileProps = AccountActions & NavigationProfile

export const Profile = ({
  intl,
  type,
  photo,
  name,
  onLogout,
  onOpenSettings,
  onOpenPortfolio,
  onOpenSubscription,
  onOpenMyProjects,
  onOpenNewMyProjects,
  onOpenMyReplies,
}: ProfileProps) => (
  <Row justifyContent='flex-end'>
    <Condition match={type === 'specialist'}>
      <Layout flexBasis={20} />
      <Layout display={['none', 'none', 'flex']}>
        <BaseNavLink onClick={onOpenMyReplies}>
          {intl.formatMessage(messages.myReplies)}
        </BaseNavLink>
      </Layout>
      <Layout flexBasis={[0, 0, 24]} />
    </Condition>
    <Condition match={type === 'customer'}>
      <Layout flexBasis={20} />
      <Layout display={['none', 'none', 'flex']}>
        <BaseNavLink onClick={onOpenMyProjects}>
          {intl.formatMessage(messages.myProjects)}
        </BaseNavLink>
      </Layout>
      <Layout flexBasis={[0, 0, 32]} />
      <Layout alignItems='center' display={['none', 'none', 'flex']}>
        <Button
          color='chicago'
          size='small'
          fontWeight='bold'
          borderRadius='large'
          onClick={onOpenNewMyProjects}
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
            <Condition match={type === 'specialist'}>
              <DropdownItem onClick={onOpenPortfolio}>
                <Text>{intl.formatMessage(messages.portfolio)}</Text>
              </DropdownItem>
              <DropdownItem onClick={onOpenSubscription}>
                <Text>{intl.formatMessage(messages.subscription)}</Text>
              </DropdownItem>
            </Condition>
            <DropdownItem onClick={onOpenSettings}>
              <Text>{intl.formatMessage(messages.settings)}</Text>
            </DropdownItem>
            <DropdownItem onClick={onLogout}>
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

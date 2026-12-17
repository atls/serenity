import type { Profile as Props } from './interfaces/profile.js'

import { Link }                  from '@atls-ui-parts/link'
import React                     from 'react'

import { Avatar }                from '@ui/avatar'
import { Button }                from '@ui/button'
import { Condition }             from '@ui/condition'
import { Dropdown }              from '@ui/dropdown'
import { DropdownItem }          from '@ui/dropdown'
import { DropdownTrigger }       from '@ui/dropdown'
import { ArrowDownIcon }         from '@ui/icons'
import { Layout }                from '@ui/layout'
import { Row }                   from '@ui/layout'
import { Text }                  from '@ui/text'

import { Logout }                from './logout.js'
import messages                  from './locales/messages.js'

export const Profile = ({ intl, type, photo, name, menu }: Props) => (
  <Row justifyContent='flex-end'>
    <Condition match={type === 'specialist' && Boolean(menu.repliesUrl)}>
      <Layout flexBasis={20} />
      <Layout display={['none', 'none', 'flex']}>
        <Link icon={false} href={menu.repliesUrl ?? ''}>
          {intl.formatMessage(messages.myReplies)}
        </Link>
      </Layout>
      <Layout flexBasis={[0, 0, 24]} />
    </Condition>
    <Condition match={type === 'customer' && Boolean(menu.projectsUrl)}>
      <Layout flexBasis={20} />
      <Layout display={['none', 'none', 'flex']}>
        <Link icon={false} href={menu.projectsUrl ?? ''}>
          {intl.formatMessage(messages.myProjects)}
        </Link>
      </Layout>
    </Condition>
    <Condition match={type === 'customer' && Boolean(menu.newProjectUrl)}>
      <Layout flexBasis={[0, 0, 32]} />
      <Layout alignItems='center' display={['none', 'none', 'flex']}>
        <Button
          color='chicago'
          size='small'
          fontWeight='bold'
          borderRadius='large'
          as='a'
          href={menu.newProjectUrl}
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
            <Condition match={type === 'specialist' && Boolean(menu.portfolioUrl)}>
              <DropdownItem>
                <Link icon={false} href={menu.portfolioUrl ?? ''}>
                  {intl.formatMessage(messages.portfolio)}
                </Link>
              </DropdownItem>
            </Condition>
            <DropdownItem>
              <Link icon={false} href={menu.settingsUrl}>
                {intl.formatMessage(messages.settings)}
              </Link>
            </DropdownItem>
            <DropdownItem>
              <Logout action={menu.logoutUrl}>{intl.formatMessage(messages.logout)}</Logout>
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

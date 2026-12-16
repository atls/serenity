import type { IntlShape } from 'react-intl'

import React              from 'react'

import { Avatar }         from '@ui/avatar'
import { Divider }        from '@ui/divider'
import { Box }            from '@ui/layout'
import { Column }         from '@ui/layout'
import { Layout }         from '@ui/layout'
import { Row }            from '@ui/layout'
import { RelativeTime }   from '@ui/relative-time'
import { Text }           from '@ui/text'

import messages           from './messages.js'

export const ProjectCustomer = ({
  intl,
  profile,
  member,
  activity,
}: {
  intl: IntlShape
  profile?: {
    photo?: { url: string } | null
    personalInformation?: { firstName: string; lastName: string }
    address?: { formatted: string | null } | null
  }
  member?: { completedProjects: number; openProjects: number }
  activity?: { last: string | null } | null
}) => (
  <Box
    width='100%'
    border='black'
    borderRadius='extra'
    boxShadow='black'
    position='relative'
    flexDirection='column'
  >
    <Column px={25} boxSizing='border-box'>
      <Layout position='absolute' top={-80} alignSelf='center'>
        <Avatar width={160} height={160} src={profile?.photo?.url} />
      </Layout>
      <Layout flexBasis={95} />
      <Layout justifyContent='center'>
        <Text fontSize='regular' lineHeight='medium' wordBreak='break-word'>
          {profile?.personalInformation &&
            `${profile.personalInformation.firstName} ${profile.personalInformation.lastName}`}
        </Text>
      </Layout>
      <Layout flexBasis='2px' />
      {profile?.address?.formatted && (
        <Layout justifyContent='center'>
          <Text color='silver' lineHeight='medium' wordBreak='break-word'>
            {profile.address.formatted}
          </Text>
        </Layout>
      )}
    </Column>
    <Layout flexBasis={17} />
    <Divider />
    <Layout flexBasis={17} />
    <Column px={25} boxSizing='border-box'>
      <Layout>
        <Row justifyContent='space-between'>
          <Layout>
            <Text fontWeight='medium' color='stormdust' lineHeight='extra'>
              {intl.formatMessage(messages.completeProjects)}
            </Text>
          </Layout>
          <Layout flexBasis={20} />
          <Layout>
            <Text fontWeight='medium' lineHeight='extra'>
              {member?.completedProjects}
            </Text>
          </Layout>
        </Row>
      </Layout>
      <Layout flexBasis={14} />
      <Layout>
        <Row justifyContent='space-between'>
          <Layout>
            <Text fontWeight='medium' color='stormdust' lineHeight='extra'>
              {intl.formatMessage(messages.openProjects)}
            </Text>
          </Layout>
          <Layout flexBasis={20} />
          <Layout>
            <Text fontWeight='medium' lineHeight='extra'>
              {member?.openProjects}
            </Text>
          </Layout>
        </Row>
      </Layout>
      <Layout flexBasis={14} />
      <Layout>
        <Row justifyContent='space-between'>
          <Layout>
            <Text fontWeight='medium' color='stormdust' lineHeight='extra'>
              {intl.formatMessage(messages.activity)}
            </Text>
          </Layout>
          <Layout flexBasis={20} />
          <Layout>
            <Text fontWeight='medium' lineHeight='extra'>
              {activity?.last && <RelativeTime value={activity.last} />}
            </Text>
          </Layout>
        </Row>
      </Layout>
    </Column>
    <Layout flexBasis={28} />
  </Box>
)

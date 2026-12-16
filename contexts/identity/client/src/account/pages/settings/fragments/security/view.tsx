import type { IntlShape } from 'react-intl'

import { FlowNode }       from '@atls/next-identity-integration'
import { FlowSubmit }     from '@atls/next-identity-integration'
import React              from 'react'

import { Button }         from '@serenity/ui/button'
import { Input }          from '@serenity/ui/input'
import { Box }            from '@ui/layout'
import { Column }         from '@ui/layout'
import { Layout }         from '@ui/layout'
import { Text }           from '@ui/text'

import { RoleChoice }     from '../../../../features/role/index.js'
import { useRoleChoice }  from '../../../../features/role/index.js'
import messages           from './messages.js'

export const Settings = ({ intl }: { intl: IntlShape }) => {
  const role = useRoleChoice()
  return (
    <Box width={400} mx={[32, 0]}>
      <Column>
        <Layout>
          <Text color='title' fontWeight='bold' fontSize='giant'>
            {intl.formatMessage(messages.profileSettings)}
          </Text>
        </Layout>
        <Layout flexBasis={[32, 32, 32]} />
        <RoleChoice {...role} />
        <Layout>
          <FlowNode name='traits.email'>
            {({ attributes }, value, onChange) => (
              <Input
                {...attributes}
                type='email'
                placeholder={intl.formatMessage(messages.enterNewEmail)}
                value={value}
                onChange={(event) => {
                  onChange(event.currentTarget.value)
                }}
              />
            )}
          </FlowNode>
        </Layout>
        <Layout flexBasis={30} />
        <Layout>
          <FlowSubmit>
            {({ onSubmit, submitting }) => (
              <Button
                disabled={submitting}
                fullWidth
                type='submit'
                onClick={() => {
                  if (role.validate()) onSubmit({ method: 'profile' })
                }}
              >
                {intl.formatMessage(messages.save)}
              </Button>
            )}
          </FlowSubmit>
        </Layout>
      </Column>
    </Box>
  )
}

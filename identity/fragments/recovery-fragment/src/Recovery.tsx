import type { IntlShape }   from 'react-intl'

import { FlowNode }         from '@atls/next-identity-integration'
import { FlowSubmit }       from '@atls/next-identity-integration'
import { FlowMessages }     from '@atls/next-identity-integration'
import { FlowNodeMessages } from '@atls/next-identity-integration'
import React                from 'react'

import { Button }           from '@serenity/ui/button'
import { Input }            from '@serenity/ui/input'
import { Box }              from '@ui/layout'
import { Column }           from '@ui/layout'
import { Layout }           from '@ui/layout'
import { Text }             from '@ui/text'

import { recoveryMessage }  from './recovery-message.js'
import messages             from './messages.js'

export const Recovery = ({ intl }: { intl: IntlShape }) => (
  <Box width={400} mx={[32, 0]}>
    <Column>
      <Layout>
        <Text color='title' fontWeight='bold' fontSize='giant'>
          {intl.formatMessage(messages.resetPassword)}
        </Text>
      </Layout>
      <Layout flexBasis={[32, 32, 32]} />
      <FlowMessages>
        {(notices) => (
          <>
            {recoveryMessage(notices) === 'invalid' && (
              <p role='alert'>Ссылка недействительна или устарела. Запросите новую.</p>
            )}
            {recoveryMessage(notices) === 'error' && (
              <p role='alert'>Не удалось запросить письмо. Повторите попытку.</p>
            )}
            {recoveryMessage(notices) === 'sent' && (
              <p role='status'>Если адрес зарегистрирован, на него придёт письмо со ссылкой.</p>
            )}
          </>
        )}
      </FlowMessages>
      <Layout>
        <FlowNode name='email'>
          {({ attributes }, value, onChange) => (
            <Input
              {...attributes}
              type='email'
              placeholder={intl.formatMessage(messages.email)}
              value={value}
              onChange={(event) => {
                onChange(event.currentTarget.value)
              }}
            />
          )}
        </FlowNode>
      </Layout>
      <FlowNodeMessages name='email'>
        {(notices) => (
          <div role='alert'>
            {notices.some((notice) => notice.type === 'error') && 'Проверьте адрес почты'}
          </div>
        )}
      </FlowNodeMessages>
      <Layout flexBasis={24} />
      <Layout>
        <FlowSubmit>
          {({ onSubmit, submitting }) => (
            <Button
              disabled={submitting}
              fullWidth
              onClick={() => {
                onSubmit({ method: 'link' })
              }}
            >
              {intl.formatMessage(messages.sendMail)}
            </Button>
          )}
        </FlowSubmit>
      </Layout>
    </Column>
  </Box>
)

import { FlowNode }        from '@atls/next-identity-integration'
import { FlowSubmit }      from '@atls/next-identity-integration'
import { useFlow }         from '@atls/next-identity-integration'
import { useFlowNode }     from '@atls/next-identity-integration'
import { useIntl }         from 'react-intl'
import React               from 'react'

import { Button }          from '@serenity/ui/button'
import { Input }           from '@serenity/ui/input'
import { Paragraph }       from '@serenity/ui/text'
import { Title }           from '@serenity/ui/text'

import { AccessLayout }    from '../../../../widgets/access/index.js'
import { fields }          from '../../../../widgets/access/index.js'
import { heading }         from '../../../../widgets/access/index.js'
import { recoveryMessage } from './notice.js'
import messages            from './messages.js'

export const Request = () => {
  const intl = useIntl()
  const { flow } = useFlow()
  const email = useFlowNode('email')
  const state = recoveryMessage(flow?.ui.messages ?? [])
  return (
    <AccessLayout>
      <FlowSubmit>
        {({ onSubmit, submitting }) => (
          <form
            className={fields}
            onSubmit={(event) => {
              event.preventDefault()
              if (email && !submitting) onSubmit({ method: 'link' })
            }}
          >
            <Title className={heading}>{intl.formatMessage(messages.resetPassword)}</Title>
            {state === 'invalid' && (
              <Paragraph role='alert'>
                Ссылка недействительна или устарела. Запросите новую.
              </Paragraph>
            )}
            {state === 'error' && (
              <Paragraph role='alert'>Не удалось запросить письмо. Повторите попытку.</Paragraph>
            )}
            {state === 'sent' && (
              <Paragraph role='status'>
                Если адрес зарегистрирован, на него придёт письмо со ссылкой.
              </Paragraph>
            )}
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
            {email?.messages.some((notice) => notice.type === 'error') && (
              <Paragraph role='alert'>Проверьте адрес почты</Paragraph>
            )}
            <Button type='submit' disabled={!email || submitting} fullWidth>
              {intl.formatMessage(messages.sendMail)}
            </Button>
          </form>
        )}
      </FlowSubmit>
    </AccessLayout>
  )
}

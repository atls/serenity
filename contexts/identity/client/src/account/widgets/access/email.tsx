import { FlowNode }    from '@atls/next-identity-integration'
import { useFlowNode } from '@atls/next-identity-integration'
import { useIntl }     from 'react-intl'
import React           from 'react'

import { Input }       from '@serenity/ui/input'
import { Paragraph }   from '@serenity/ui/text'

import { messages }    from './locales/messages.js'
import { notice }      from './styles.css.js'

export function EmailField({ name, label }: { name: 'email' | 'traits.email'; label: string }) {
  const intl = useIntl()
  const node = useFlowNode(name)
  return (
    <>
      <FlowNode name={name}>
        {({ attributes }, value, change) => (
          <Input
            {...attributes}
            required
            type='email'
            autoComplete='email'
            placeholder={label}
            value={value || ''}
            onChange={(event) => {
              change(event.currentTarget.value)
            }}
          />
        )}
      </FlowNode>
      {node?.messages.some((message) => message.type === 'error') && (
        <Paragraph className={notice} role='alert'>
          {intl.formatMessage(messages.invalidEmail)}
        </Paragraph>
      )}
    </>
  )
}

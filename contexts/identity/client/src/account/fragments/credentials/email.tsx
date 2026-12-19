import type { OryNodeInputProps } from '@ory/elements-react'

import { useIntl }                from 'react-intl'
import React                      from 'react'

import { EmailInput }             from '@serenity/ui/input'

import { DefaultInput }           from './defaults.js'
import { messages }               from './locales/messages.js'

export function Email(props: OryNodeInputProps) {
  const { inputProps } = props
  const intl = useIntl()
  const { id, name, ref, value, disabled, onBlur, onChange } = inputProps
  return (
    <EmailInput
      ref={ref}
      id={id}
      name={name}
      value={String(value ?? '')}
      disabled={disabled}
      submission={
        <DefaultInput
          {...props}
          inputProps={{ ...inputProps, id: `${id}-value`, type: 'hidden', ref: () => undefined }}
        />
      }
      labels={{
        email: intl.formatMessage(messages.email),
        mailbox: intl.formatMessage(messages.mailbox),
        domain: intl.formatMessage(messages.domain),
      }}
      onBlur={onBlur}
      onValueChange={onChange}
    />
  )
}

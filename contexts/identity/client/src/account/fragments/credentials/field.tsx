import type { OryNodeInputProps } from '@ory/elements-react'

import { useContext }             from 'react'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { Input }                  from '@serenity/ui/input'

import { DefaultInput }           from './defaults.js'
import { Email }                  from './email.js'
import { Destinations }           from './navigation.js'
import { Password }               from './password/view.js'
import { messages }               from './locales/messages.js'

export function Field(props: OryNodeInputProps) {
  const { inputProps } = props
  const { kind } = useContext(Destinations)
  const intl = useIntl()
  const { name, type } = inputProps
  if (type === 'password')
    return (
      <Password
        inputProps={inputProps}
        login={kind === 'login'}
        confirm={kind === 'registration'}
      />
    )
  if (type === 'hidden') return <DefaultInput {...props} />
  if (name === 'traits.email' && kind === 'registration') return <Email {...props} />
  const email = name === 'traits.email' || name === 'email'
  if (!email && name !== 'identifier') return <DefaultInput {...props} />
  return (
    <Input
      {...inputProps}
      type={email ? 'email' : 'text'}
      placeholder={intl.formatMessage(email ? messages.email : messages.identifier)}
      value={inputProps.value ?? ''}
    />
  )
}

'use client'

import type { ComponentProps } from 'react'

import { Login }               from '@ory/elements-react/theme'
import { useIntl }             from 'react-intl'
import React                   from 'react'

import { AccountCard }         from '@identity/client/account/form'
import { components }          from '@identity/client/account/form'

import messages                from '../../locales/messages.js'

export function Credentials(props: Pick<ComponentProps<typeof Login>, 'config' | 'flow'>) {
  const intl = useIntl()
  return (
    <AccountCard kind='login' title={intl.formatMessage(messages.title)}>
      <Login {...props} components={components} />
    </AccountCard>
  )
}

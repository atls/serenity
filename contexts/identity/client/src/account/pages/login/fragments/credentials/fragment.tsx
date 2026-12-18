'use client'

import type { ComponentProps } from 'react'

import { Login }               from '@ory/elements-react/theme'
import { useIntl }             from 'react-intl'
import React                   from 'react'

import { AccountCard }         from '@identity/client/account/form'
import { components }          from '@identity/client/account/form'

import messages                from '../../locales/messages.js'

export function Credentials({
  returnTo,
  flow,
  config,
}: Pick<ComponentProps<typeof Login>, 'config' | 'flow'> & { returnTo: string }) {
  const intl = useIntl()
  return (
    <AccountCard returnTo={returnTo} kind='login' title={intl.formatMessage(messages.title)}>
      <Login flow={flow} config={config} components={components} />
    </AccountCard>
  )
}

'use client'

import type { ComponentProps } from 'react'

import { Recovery }            from '@ory/elements-react/theme'
import { useIntl }             from 'react-intl'
import React                   from 'react'

import { AccountCard }         from '@identity/client/account/form'
import { components }          from '@identity/client/account/form'

import messages                from '../../locales/messages.js'

export function Credentials(props: Pick<ComponentProps<typeof Recovery>, 'config' | 'flow'>) {
  const intl = useIntl()
  return (
    <AccountCard kind='recovery' title={intl.formatMessage(messages.title)}>
      <Recovery {...props} components={components} />
    </AccountCard>
  )
}

'use client'

import type { ComponentProps } from 'react'

import { Registration }        from '@ory/elements-react/theme'
import { useIntl }             from 'react-intl'
import React                   from 'react'

import { AccountCard }         from '@identity/client/account/form'
import { components }          from '@identity/client/account/form'

import messages                from '../../locales/messages.js'

export function Credentials(props: Pick<ComponentProps<typeof Registration>, 'config' | 'flow'>) {
  const intl = useIntl()
  return (
    <AccountCard kind='registration' title={intl.formatMessage(messages.title)}>
      <Registration {...props} components={components} />
    </AccountCard>
  )
}

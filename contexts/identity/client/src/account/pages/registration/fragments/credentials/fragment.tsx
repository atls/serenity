'use client'

import type { ComponentProps } from 'react'

import { Registration }        from '@ory/elements-react/theme'
import { useIntl }             from 'react-intl'
import React                   from 'react'

import { AccountCard }         from '@identity/client/account/form'
import { components }          from '@identity/client/account/form'

import messages                from '../../locales/messages.js'

export function Credentials({
  returnTo,
  flow,
  config,
}: Pick<ComponentProps<typeof Registration>, 'config' | 'flow'> & { returnTo: string }) {
  const intl = useIntl()
  return (
    <AccountCard returnTo={returnTo} kind='registration' title={intl.formatMessage(messages.title)}>
      <Registration flow={flow} config={config} components={components} />
    </AccountCard>
  )
}

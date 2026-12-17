import type { AccountPageProps } from '@identity/client/account/config'

import { Login }                 from '@ory/elements-react/theme'
import { useLoginFlow }          from '@ory/nextjs/pages'
import { useIntl }               from 'react-intl'
import React                     from 'react'

import { AccountLayout }         from '@identity/client/account/layout'
import { accountConfig }         from '@identity/client/account/config'

import { Metadata }              from './metadata.js'

export default function LoginPage({ origin, site, name, back }: AccountPageProps) {
  const flow = useLoginFlow()
  const { locale } = useIntl()
  const config = accountConfig(origin, site, name, locale)
  if (!flow) return <Metadata />
  return (
    <>
      <Metadata />
      <AccountLayout back={back}>
        <Login flow={flow} config={config} />
      </AccountLayout>
    </>
  )
}

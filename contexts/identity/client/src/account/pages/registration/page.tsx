import type { AccountPageProps } from '@identity/client/account/config'

import { Registration }          from '@ory/elements-react/theme'
import { useRegistrationFlow }   from '@ory/nextjs/pages'
import { useIntl }               from 'react-intl'
import React                     from 'react'

import { AccountLayout }         from '@identity/client/account/layout'
import { accountConfig }         from '@identity/client/account/config'

import { Metadata }              from './metadata.js'

export default function RegistrationPage({ origin, site, name, back }: AccountPageProps) {
  const flow = useRegistrationFlow()
  const { locale } = useIntl()
  const config = accountConfig(origin, site, name, locale)
  if (!flow) return <Metadata />
  return (
    <>
      <Metadata />
      <AccountLayout back={back}>
        <Registration flow={flow} config={config} />
      </AccountLayout>
    </>
  )
}

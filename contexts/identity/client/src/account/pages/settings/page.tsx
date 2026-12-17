import type { AccountPageProps } from '@identity/client/account/config'

import { Settings }              from '@ory/elements-react/theme'
import { useSettingsFlow }       from '@ory/nextjs/pages'
import { useIntl }               from 'react-intl'
import React                     from 'react'

import { AccountLayout }         from '@identity/client/account/layout'
import { accountConfig }         from '@identity/client/account/config'

import { Metadata }              from './metadata.js'

export default function SettingsPage({ origin, site, name, back }: AccountPageProps) {
  const flow = useSettingsFlow()
  const { locale } = useIntl()
  const config = accountConfig(origin, site, name, locale)
  if (!flow) return <Metadata />
  return (
    <>
      <Metadata />
      <AccountLayout back={back}>
        <Settings flow={flow} config={config} />
      </AccountLayout>
    </>
  )
}

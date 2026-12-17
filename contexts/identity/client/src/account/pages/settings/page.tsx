import { SettingsFlow }  from '@atls/next-identity-integration/page-router'
import React             from 'react'

import { AccountLayout } from '../../layout.js'
import { Metadata }      from './metadata.js'
import Form              from './fragments/form/fragment.js'

export default function SettingsPage() {
  return (
    <>
      <Metadata />
      <AccountLayout back='/auth/login'>
        <SettingsFlow>
          <Form />
        </SettingsFlow>
      </AccountLayout>
    </>
  )
}

import { LoginFlow }     from '@atls/next-identity-integration/page-router'
import React             from 'react'

import { AccountLayout } from '../../layout.js'
import { Metadata }      from './metadata.js'
import Form              from './fragments/form/fragment.js'

export default function LoginPage({ back }: { back: string }) {
  return (
    <>
      <Metadata />
      <AccountLayout back={back}>
        <LoginFlow>
          <Form />
        </LoginFlow>
      </AccountLayout>
    </>
  )
}

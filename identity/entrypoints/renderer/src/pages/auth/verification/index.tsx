import { VerificationFlow } from '@atls/next-identity-integration/page-router'
import Head                 from 'next/head'
import React                from 'react'

import { VerificationPage } from '@identity/client/account/verification'
import { metadata }         from '@identity/client/account/verification'

export default function Verification() {
  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name='description' content={metadata.description} />
        <meta name='robots' content='noindex,nofollow' />
      </Head>
      <VerificationFlow>
        <VerificationPage />
      </VerificationFlow>
    </>
  )
}

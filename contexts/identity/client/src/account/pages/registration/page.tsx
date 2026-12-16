'use client'

import { RegistrationFlow }     from '@atls/next-identity-integration/app-router'

import { RegistrationFragment } from './fragments/credentials/fragment.js'

export function RegistrationPage() {
  return (
    <RegistrationFlow shouldRedirect={false} passEmail={false}>
      <RegistrationFragment />
    </RegistrationFlow>
  )
}

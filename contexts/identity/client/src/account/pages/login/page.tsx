'use client'

import { LoginFlow }     from '@atls/next-identity-integration/app-router'

import { LoginFragment } from './fragments/credentials/fragment.js'

export function LoginPage({
  back,
  registration,
  fallback,
}: {
  back: string
  registration: string
  fallback: string
}) {
  return (
    <LoginFlow returnToUrl={fallback}>
      <LoginFragment back={back} registration={registration} />
    </LoginFlow>
  )
}

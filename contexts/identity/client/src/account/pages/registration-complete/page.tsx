'use client'

import { RegistrationCompleteFragment } from './fragments/welcome/fragment.js'

export function RegistrationCompletePage({
  siteUrl,
  accountUrl,
}: {
  siteUrl: string
  accountUrl: string
}) {
  return <RegistrationCompleteFragment siteUrl={siteUrl} accountUrl={accountUrl} />
}

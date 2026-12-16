'use client'

import { RecoveryCompleteFragment } from './fragments/confirmation/fragment.js'

export function RecoveryCompletePage({ siteUrl }: { siteUrl: string }) {
  return <RecoveryCompleteFragment siteUrl={siteUrl} />
}

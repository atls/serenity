'use client'

import { RecoveryFlow }     from '@atls/next-identity-integration/app-router'

import { RecoveryFragment } from './fragments/request/fragment.js'

export function RecoveryPage() {
  return (
    <RecoveryFlow>
      <RecoveryFragment />
    </RecoveryFlow>
  )
}

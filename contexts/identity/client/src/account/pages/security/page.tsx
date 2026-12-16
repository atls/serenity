'use client'

import { SettingsFlow }     from '@atls/next-identity-integration/app-router'

import { SecurityFragment } from './fragments/security/fragment.js'

export function SecurityPage() {
  return (
    <SettingsFlow>
      <SecurityFragment />
    </SettingsFlow>
  )
}

'use client'

import { SettingsFlow }     from '@atls/next-identity-integration/app-router'

import { SecurityFragment } from './fragments/credentials/fragment.js'

export function SecurityPage() {
  return (
    <SettingsFlow>
      <SecurityFragment />
    </SettingsFlow>
  )
}

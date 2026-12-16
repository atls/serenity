import { SettingsFlow } from '@atls/next-identity-integration/page-router'
import React            from 'react'

import { Credentials }  from './fragments/credentials/fragment.js'

export const SecurityPage = () => (
  <SettingsFlow>
    <Credentials />
  </SettingsFlow>
)

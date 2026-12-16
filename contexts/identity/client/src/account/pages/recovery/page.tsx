import { RecoveryFlow } from '@atls/next-identity-integration/page-router'
import React            from 'react'

import { Request }      from './fragments/request/fragment.js'

export const RecoveryPage = () => (
  <RecoveryFlow>
    <Request />
  </RecoveryFlow>
)

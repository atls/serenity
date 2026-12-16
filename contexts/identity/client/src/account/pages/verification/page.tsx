'use client'

import { VerificationFlow }     from '@atls/next-identity-integration/app-router'
import React                    from 'react'

import { VerificationFragment } from './fragments/challenge/fragment.js'

export const VerificationPage = () => (
  <VerificationFlow>
    <VerificationFragment />
  </VerificationFlow>
)

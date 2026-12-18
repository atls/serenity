import type { Recovery }       from '@ory/elements-react/theme'
import type { ComponentProps } from 'react'

import React                   from 'react'

import { Credentials }         from './fragments/credentials/fragment.js'

export function RecoveryPage(
  props: Pick<ComponentProps<typeof Recovery>, 'config' | 'flow'> & { returnTo: string }
) {
  return <Credentials {...props} />
}

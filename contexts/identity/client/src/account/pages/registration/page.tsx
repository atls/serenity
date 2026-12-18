import type { Registration }   from '@ory/elements-react/theme'
import type { ComponentProps } from 'react'

import React                   from 'react'

import { Credentials }         from './fragments/credentials/fragment.js'

export function RegistrationPage(
  props: Pick<ComponentProps<typeof Registration>, 'config' | 'flow'> & { returnTo: string }
) {
  return <Credentials {...props} />
}

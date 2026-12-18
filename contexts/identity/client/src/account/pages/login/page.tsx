import type { Login }          from '@ory/elements-react/theme'
import type { ComponentProps } from 'react'

import React                   from 'react'

import { Credentials }         from './fragments/credentials/fragment.js'

export function LoginPage(
  props: Pick<ComponentProps<typeof Login>, 'config' | 'flow'> & { returnTo: string }
) {
  return <Credentials {...props} />
}

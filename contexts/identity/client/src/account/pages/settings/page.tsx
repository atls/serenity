import type { Settings }       from '@ory/elements-react/theme'
import type { ComponentProps } from 'react'

import React                   from 'react'

import { Credentials }         from './fragments/credentials/fragment.js'

export function SettingsPage(props: Pick<ComponentProps<typeof Settings>, 'config' | 'flow'>) {
  return <Credentials {...props} />
}

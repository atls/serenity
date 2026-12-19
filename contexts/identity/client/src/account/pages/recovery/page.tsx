import type { CredentialsProps } from '../../fragments/credentials/index.js'

import React                     from 'react'

import { Credentials }           from '../../fragments/credentials/index.js'
import messages                  from './locales/messages.js'
export function RecoveryPage(props: CredentialsProps<'recovery'>) {
  return <Credentials kind='recovery' title={messages.title} {...props} />
}

import type { CredentialsProps } from '../../fragments/credentials/index.js'

import React                     from 'react'

import { Credentials }           from '../../fragments/credentials/index.js'
import messages                  from './locales/messages.js'
export function RegistrationPage(props: CredentialsProps<'registration'>) {
  return <Credentials kind='registration' title={messages.title} {...props} />
}

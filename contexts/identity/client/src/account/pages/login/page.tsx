import type { CredentialsProps } from '../../fragments/credentials/index.js'

import React                     from 'react'

import { Credentials }           from '../../fragments/credentials/index.js'
import messages                  from './locales/messages.js'
export function LoginPage(props: CredentialsProps<'login'>) {
  return <Credentials kind='login' title={messages.title} {...props} />
}

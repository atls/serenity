import type { CredentialsProps } from '../../fragments/credentials/index.js'

import React                     from 'react'

import { Credentials }           from '../../fragments/credentials/index.js'
import messages                  from './locales/messages.js'
export function SettingsPage(props: CredentialsProps<'settings'>) {
  return <Credentials kind='settings' title={messages.title} {...props} />
}

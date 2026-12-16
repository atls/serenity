import { headers }                        from 'next/headers'

import { RegistrationCompletePage }       from '@identity/client/account/registration'
import { completionMetadata as metadata } from '@identity/client/account/registration'

import { destinations }                   from '../../../return-to.js'
export { metadata }
export default async function Complete() {
  const { site, accounts } = destinations(await headers())
  return (
    <RegistrationCompletePage
      siteUrl={site}
      accountUrl={new URL('/profile/settings', accounts).href}
    />
  )
}

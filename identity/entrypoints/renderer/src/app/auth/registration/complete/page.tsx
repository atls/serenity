import { RegistrationCompletePage } from '@identity/client/account/registration-complete'
import { metadata }                 from '@identity/client/account/registration-complete'

import { destinations }             from '../../../return-to.js'
export { metadata }
export default function Complete() {
  const { site, accounts } = destinations()
  return (
    <RegistrationCompletePage
      siteUrl={site}
      accountUrl={new URL('/profile/settings', accounts).href}
    />
  )
}

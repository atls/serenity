import { headers }                        from 'next/headers'

import { RecoveryCompletePage }           from '@identity/client/account/recovery'
import { completionMetadata as metadata } from '@identity/client/account/recovery'

import { destinations }                   from '../../../return-to.js'
export { metadata }
export default async function Complete() {
  return <RecoveryCompletePage siteUrl={destinations(await headers()).site} />
}

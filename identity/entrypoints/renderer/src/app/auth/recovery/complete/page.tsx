import { RecoveryCompletePage } from '@identity/client/account/recovery-complete'
import { metadata }             from '@identity/client/account/recovery-complete'

import { destinations }         from '../../../return-to.js'
export { metadata }
export default function Complete() {
  return <RecoveryCompletePage siteUrl={destinations().site} />
}

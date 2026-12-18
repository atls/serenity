import type { RequestProps } from '../request.js'

import { getRecoveryFlow }   from '@ory/nextjs/app'

import { RecoveryPage }      from '@identity/client/account/recovery'

import { account }           from '../request.js'
import { flowDestination }   from '../return-to.js'
export { metadata } from '@identity/client/account/recovery'

export default async function Page(props: RequestProps) {
  const { config, params, back } = await account(props)

  const flow = await getRecoveryFlow(config, params)
  if (!flow) throw new Error('Missing Ory flow')
  return (
    <RecoveryPage config={config} flow={flow} returnTo={flowDestination(flow, back, process.env)} />
  )
}

import type { RequestProps }   from '../request.js'

import { getRegistrationFlow } from '@ory/nextjs/app'

import { RegistrationPage }    from '@identity/client/account/registration'

import { account }             from '../request.js'
import { flowDestination }     from '../return-to.js'
export { metadata } from '@identity/client/account/registration'

export default async function Page(props: RequestProps) {
  const { config, params, back } = await account(props)

  const flow = await getRegistrationFlow(config, params)
  if (!flow) throw new Error('Missing Ory flow')
  return (
    <RegistrationPage
      config={config}
      flow={flow}
      returnTo={flowDestination(flow, back, process.env)}
    />
  )
}

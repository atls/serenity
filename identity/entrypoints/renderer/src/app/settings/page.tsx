import type { RequestProps } from '../request.js'

import { getSettingsFlow }   from '@ory/nextjs/app'

import { SettingsPage }      from '@identity/client/account/settings'

import { account }           from '../request.js'
export { metadata } from '@identity/client/account/settings'

export default async function Page(props: RequestProps) {
  const { config, params } = await account(props)

  const flow = await getSettingsFlow(config, params)
  if (!flow) throw new Error('Missing Ory flow')
  return <SettingsPage config={config} flow={flow} />
}

import type { RequestProps }  from '../request.js'

import { getLoginFlow }       from '@ory/nextjs/app'
import { headers }            from 'next/headers'
import { redirect }           from 'next/navigation'

import { LoginPage }          from '@identity/client/account/login'
import { resolveSessionUser } from '@identity/kratos/session'

import { account }            from '../request.js'
import { flowDestination }    from '../return-to.js'
import { first }              from '../return-to.js'
export { metadata } from '@identity/client/account/login'

export default async function Page(props: RequestProps) {
  const { config, params, back } = await account(props)
  if (
    !params.flow &&
    first(params.refresh) !== 'true' &&
    (await resolveSessionUser((await headers()).get('cookie') ?? undefined))
  )
    redirect(back)
  const flow = await getLoginFlow(config, params)
  if (!flow) throw new Error('Missing Ory flow')
  return (
    <LoginPage config={config} flow={flow} returnTo={flowDestination(flow, back, process.env)} />
  )
}

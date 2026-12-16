import { headers }                from 'next/headers'
import { redirect }               from 'next/navigation'

import { CabinetProfileDocument } from '@serenity/api/serenity/public'
import { createClient }           from '@serenity/api/serenity/public/client'

import { gateway }                from './config.js'
import { links }                  from './navigation.js'
import { sessionCookie }          from './session-cookie.js'

export const session = async () => {
  const cookie = sessionCookie((await headers()).get('cookie'))
  if (!cookie) redirect(links().login)
  const client = createClient({ apolloUrl: gateway() }, cookie)
  const { data } = await client.query({
    query: CabinetProfileDocument,
    fetchPolicy: 'no-cache',
    context: {
      fetchOptions: { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000) },
    },
  })
  if (!data?.me) redirect(links().login)
  if (!data.me.profile?.type) redirect(links().security)
  return { client, member: data.me }
}

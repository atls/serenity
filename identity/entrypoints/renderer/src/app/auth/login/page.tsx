import type { PageProps }     from '../../redirect.js'

import { headers }            from 'next/headers'
import { redirect }           from 'next/navigation'

import { LoginPage }          from '@identity/client/account/login'
import { metadata }           from '@identity/client/account/login'
import { resolveSessionUser } from '@identity/kratos-adapter/session'

import { checkedQuery }       from '../../redirect.js'
import { destinations }       from '../../return-to.js'

export { metadata }

export default async function Login({ searchParams }: PageProps) {
  const params = checkedQuery('/auth/login', await searchParams)
  const { site, accounts } = destinations()
  const destination = params.get('return_to')
  if (params.get('refresh') !== 'true' && !params.has('flow')) {
    const cookie = (await headers()).get('cookie')
    if (cookie && (await resolveSessionUser(cookie))) redirect(destination || site)
  }
  const registration = new URL('/auth/registration', accounts)
  if (destination) registration.searchParams.set('return_to', destination)
  return (
    <LoginPage
      key={params.toString()}
      back={destination || site}
      registration={registration.href}
      fallback={new URL('/profile/settings', accounts).href}
    />
  )
}

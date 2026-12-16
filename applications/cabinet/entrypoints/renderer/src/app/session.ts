import { headers }                from 'next/headers'
import { redirect }               from 'next/navigation'

import { CabinetProfileDocument } from '@serenity/api/serenity/public'
import { createClient }           from '@serenity/api/serenity/public/client'

import { sessionCookie }          from './session-cookie.js'

const origin = (key: string, localPort: number) => {
  const value = process.env[key]
  if (!value && process.env.NODE_ENV === 'production') throw new Error(`Missing ${key}`)
  return new URL(value || `http://localhost:${localPort}`).origin
}

export const links = (path = '/settings') => {
  const cabinet = origin('SERENITY_CABINET_URL', 3003)
  const accounts = origin('SERENITY_ACCOUNTS_URL', 3002)
  const settings = new URL(cabinet)
  const [pathname, query] = path.split('?')
  settings.pathname = pathname
  if (query) settings.search = query
  const login = new URL('/signin', accounts)
  login.searchParams.set('return_to', settings.href)
  const logout = new URL('/signout', accounts)
  logout.searchParams.set('return_to', new URL('/signed-out', cabinet).href)
  return {
    site: origin('SERENITY_SITE_URL', 3000),
    login: login.href,
    logout: logout.href,
    security: new URL('/profile/settings', accounts).href,
  }
}

export const session = async (path = '/settings') => {
  const cookie = sessionCookie((await headers()).get('cookie'))
  if (!cookie) redirect(links(path).login)
  const client = createClient(
    { apolloUrl: process.env.INTERNAL_GATEWAY_URL || 'http://public-gateway:3000/' },
    cookie
  )
  const { data } = await client.query({
    query: CabinetProfileDocument,
    fetchPolicy: 'no-cache',
    context: {
      fetchOptions: { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000) },
    },
  })
  if (!data?.me) redirect(links(path).login)
  if (!data.me.profile?.type) redirect(links().security)
  return { client, member: data.me }
}

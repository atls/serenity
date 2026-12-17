import { NextResponse }      from 'next/server'

import { origin }            from '@identity/client/account/origin'
import { logoutDestination } from '@identity/kratos/session'

export async function POST(request: Request) {
  const site = origin(process.env, 'SERENITY_SITE_URL')
  const accounts = origin(process.env, 'SERENITY_ACCOUNTS_URL')
  const from = request.headers.get('origin')
  if (!from || ![site, accounts].includes(from)) return new Response(null, { status: 404 })
  const cookie = request.headers.get('cookie')
  try {
    const target = cookie
      ? await logoutDestination(cookie, accounts, site)
      : new URL('/', site).href
    return NextResponse.redirect(target, {
      status: 303,
      headers: { 'Cache-Control': 'private, no-store' },
    })
  } catch {
    return new Response(null, { status: 503, headers: { 'Cache-Control': 'private, no-store' } })
  }
}

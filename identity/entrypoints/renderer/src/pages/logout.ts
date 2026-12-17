import type { GetServerSideProps } from 'next'

import { endSession }              from '@identity/kratos/session'
import { origin }                  from '@serenity/config/origin'

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
  res.setHeader('Cache-Control', 'private, no-store')
  const site = origin(process.env, 'SERENITY_SITE_URL')
  const accounts = origin(process.env, 'SERENITY_ACCOUNTS_URL')
  if (
    req.method !== 'POST' ||
    !req.headers.origin ||
    ![site, accounts].includes(req.headers.origin)
  )
    return { notFound: true }
  try {
    const cookies = req.headers.cookie ? await endSession(req.headers.cookie) : []
    if (cookies.length) res.setHeader('Set-Cookie', cookies)
    return { redirect: { destination: new URL('/', site).href, statusCode: 303 } }
  } catch {
    res.statusCode = 503
    return { props: {} }
  }
}

export { LogoutError as default } from '@identity/client/account/layout'

import type { AccountPageProps }   from '@identity/client/account/config'
import type { GetServerSideProps } from 'next'

import { origin }                  from '@identity/client/account/origin'
import { resolveSessionUser }      from '@identity/kratos/session'

import { destination }             from './return-to.js'
import { first }                   from './return-to.js'

export const accountProps: GetServerSideProps<AccountPageProps> = async ({ query, res }) => {
  res.setHeader('Cache-Control', 'private, no-store')
  return {
    props: {
      site: origin(process.env, 'SERENITY_SITE_URL'),
      origin: origin(process.env, 'SERENITY_ACCOUNTS_URL'),
      name: process.env.SERENITY_BRAND_NAME || 'Serenity',
      back: destination(query, process.env),
    },
  }
}

export const loginProps: GetServerSideProps<AccountPageProps> = async (context) => {
  const { req, query } = context
  if (
    !query.flow &&
    first(query.refresh) !== 'true' &&
    (await resolveSessionUser(req.headers.cookie))
  ) {
    return { redirect: { destination: destination(query, process.env), permanent: false } }
  }
  return accountProps(context)
}

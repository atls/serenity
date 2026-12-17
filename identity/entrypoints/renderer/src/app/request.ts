import { accountConfig } from '@identity/client/account/config'
import { origin }        from '@identity/client/account/origin'

import { destination }   from './return-to.js'
export interface RequestProps {
  searchParams: Promise<Record<string, Array<string> | string | undefined>>
}
export async function account({ searchParams }: RequestProps) {
  const query = await searchParams
  const site = origin(process.env, 'SERENITY_SITE_URL')
  const accounts = origin(process.env, 'SERENITY_ACCOUNTS_URL')
  const name = process.env.SERENITY_BRAND_NAME || 'Serenity'
  const back = destination(query, process.env)
  const params: Record<string, Array<string> | string | undefined> = { ...query, return_to: back }
  return { params, config: accountConfig(accounts, site, name, 'ru'), back }
}

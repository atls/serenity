import type { PageProps } from '../../redirect.js'

import { SecurityPage }   from '@identity/client/account/security'
import { metadata }       from '@identity/client/account/security'

import { checkedQuery }   from '../../redirect.js'
export { metadata }
export default async function Security({ searchParams }: PageProps) {
  const { params } = await checkedQuery('/auth/settings', await searchParams)
  return <SecurityPage key={params.toString()} />
}

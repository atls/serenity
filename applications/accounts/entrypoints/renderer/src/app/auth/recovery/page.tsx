import type { PageProps } from '../../redirect.js'

import { RecoveryPage }   from '@identity/client/account/recovery'
import { metadata }       from '@identity/client/account/recovery'

import { checkedQuery }   from '../../redirect.js'
export { metadata }
export default async function Recovery({ searchParams }: PageProps) {
  const { params } = await checkedQuery('/auth/recovery', await searchParams)
  return <RecoveryPage key={params.toString()} />
}

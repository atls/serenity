import type { SearchParams } from '../request.js'

import { search }            from '@collaboration/client/specialist/list/server'
import { metadata as list }  from '@collaboration/client/specialist/list/server'

import { Storefront }        from '../storefront.js'
import { List }              from './list.js'
import { storefront }        from '../request.js'
import { first }             from '../request.js'

export const metadata = list

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const [{ q, catId }, { client, context, props }] = await Promise.all([searchParams, storefront()])
  await client.query({ ...search(first(q), first(catId)), context, errorPolicy: 'all' })
  const options = props()
  return (
    <Storefront {...options}>
      <List links={options.links} />
    </Storefront>
  )
}

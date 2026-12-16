import type { SearchParams } from '../request.js'

import { SpecialistsPage }   from '@collaboration/client/specialist/list'
import { search }            from '@collaboration/client/specialist/list'
import { metadata as list }  from '@collaboration/client/specialist/list'

import { Storefront }        from '../storefront.js'
import { storefront }        from '../request.js'
import { first }             from '../request.js'

export const metadata = list

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const [{ q, catId }, { client, context, props }] = await Promise.all([searchParams, storefront()])
  const { error } = await client.query({
    ...search(first(q), first(catId)),
    context,
    errorPolicy: 'all',
  })
  if (error) client.cache.evict({ fieldName: 'search' })
  return (
    <Storefront {...props()}>
      <SpecialistsPage />
    </Storefront>
  )
}

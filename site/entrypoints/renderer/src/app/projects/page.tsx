import type { SearchParams } from '../request.js'

import { ProjectsPage }      from '@collaboration/client/project/list'
import { search }            from '@collaboration/client/project/list'
import { metadata as list }  from '@collaboration/client/project/list'

import { Storefront }        from '../storefront.js'
import { storefront }        from '../request.js'
import { first }             from '../request.js'

export const metadata = list

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const [{ q, catId }, { client, context, props }] = await Promise.all([searchParams, storefront()])
  await client.query({ ...search(first(q), first(catId)), context, errorPolicy: 'all' })
  return (
    <Storefront {...props()}>
      <ProjectsPage />
    </Storefront>
  )
}

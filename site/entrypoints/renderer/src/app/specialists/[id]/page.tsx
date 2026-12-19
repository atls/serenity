import { notFound }       from 'next/navigation'
import { cache }          from 'react'

import { SpecialistPage } from '@collaboration/client/specialist/detail'
import { request }        from '@collaboration/client/specialist/detail'
import { select }         from '@collaboration/client/specialist/detail'
import { displayName }    from '@collaboration/client/specialist/name'

import { Storefront }     from '../../storefront.js'
import { storefront }     from '../../request.js'

type Params = { params: Promise<{ id: string }> }
const load = cache(async (id: string) => {
  const { client, context, props } = await storefront()
  const { data } = await client.query({ ...request(id), context })
  const item = select(data, id)
  if (!item) notFound()
  return { item, props }
})
export async function generateMetadata({ params }: Params) {
  const { item } = await load((await params).id)
  return { title: displayName(item), description: item.description }
}
export default async function Page({ params }: Params) {
  const { id } = await params
  const { props } = await load(id)
  return (
    <Storefront {...props()}>
      <SpecialistPage id={id} />
    </Storefront>
  )
}

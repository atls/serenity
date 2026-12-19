import { notFound }   from 'next/navigation'
import { cache }      from 'react'

import { request }    from '@collaboration/client/project/detail/server'
import { select }     from '@collaboration/client/project/detail/server'

import { Storefront } from '../../storefront.js'
import { Detail }     from './detail.js'
import { storefront } from '../../request.js'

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
  return { title: item.name, description: item.description }
}
export default async function Page({ params }: Params) {
  const { id } = await params
  const { props } = await load(id)
  const options = props()
  return (
    <Storefront {...options}>
      <Detail id={id} links={options.links} />
    </Storefront>
  )
}

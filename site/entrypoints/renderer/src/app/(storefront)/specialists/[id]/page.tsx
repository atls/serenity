import { notFound }        from 'next/navigation'
import { cache }           from 'react'

import { SpecialistPage }  from '@collaboration/client/specialist/detail'
import { request }         from '@collaboration/client/specialist/detail/server'
import { select }          from '@collaboration/client/specialist/detail/server'
import { specialistTitle } from '@collaboration/client/specialist/title'
import { queryOptions }    from '@site/renderer-entrypoint/request'
import { storefront }      from '@site/renderer-entrypoint/request'

import { Message }         from './contact.js'

type Params = { params: Promise<{ id: string }> }
const load = cache(async (id: string) => {
  const { client, options } = await storefront()
  const { data } = await client.query({ ...request(id), ...queryOptions() })
  const item = select(data, id)
  if (!item) notFound()
  return { item, links: options.links }
})
export async function generateMetadata({ params }: Params) {
  const { item } = await load((await params).id)
  return { title: specialistTitle(item), description: item.description }
}
export default async function Page({ params }: Params) {
  const { id } = await params
  const { item, links } = await load(id)
  const contact = item.profile ? (
    <Message
      links={links}
      id={item.id}
      name={specialistTitle(item)}
      photo={item.profile.photo?.url}
    />
  ) : null
  return <SpecialistPage item={item} contact={contact} />
}

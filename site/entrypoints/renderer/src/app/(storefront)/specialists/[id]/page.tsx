import { notFound }       from 'next/navigation'
import { cache }          from 'react'

import { SpecialistPage } from '@collaboration/client/specialist/detail'
import { request }        from '@collaboration/client/specialist/detail/server'
import { select }         from '@collaboration/client/specialist/detail/server'
import { fallbackTitle }  from '@collaboration/client/specialist/detail/server'
import { displayName }    from '@collaboration/client/specialist/name'

import { Message }        from './contact.js'
import { queryOptions }   from '../../../request.js'
import { storefront }     from '../../../request.js'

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
  return { title: displayName(item) || fallbackTitle, description: item.description }
}
export default async function Page({ params }: Params) {
  const { id } = await params
  const { item, links } = await load(id)
  const contact = item.profile ? (
    <Message
      links={links}
      id={item.id}
      name={displayName(item) || fallbackTitle}
      photo={item.profile.photo?.url}
    />
  ) : null
  return <SpecialistPage item={item} contact={contact} />
}

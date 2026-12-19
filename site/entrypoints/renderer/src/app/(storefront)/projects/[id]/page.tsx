import { notFound }     from 'next/navigation'
import { cache }        from 'react'

import { ProjectPage }  from '@collaboration/client/project/detail'
import { request }      from '@collaboration/client/project/detail/server'
import { select }       from '@collaboration/client/project/detail/server'
import { queryOptions } from '@site/renderer-entrypoint/request'
import { storefront }   from '@site/renderer-entrypoint/request'

import { Replies }      from './replies.js'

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
  return { title: item.name, description: item.description }
}
export default async function Page({ params }: Params) {
  const { id } = await params
  const { item, links } = await load(id)
  return (
    <ProjectPage project={item} hitsOrigin={links.hits}>
      <Replies
        id={id}
        links={links}
        status={item.status}
        incoming={item.isOwner ? item.replies : undefined}
        ownerName={item.owner.profile?.personalInformation}
      />
    </ProjectPage>
  )
}

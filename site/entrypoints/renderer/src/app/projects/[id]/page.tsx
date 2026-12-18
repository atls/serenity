import { notFound }                     from 'next/navigation'
import { cache }                        from 'react'

import { ProjectsDocument as document } from '@serenity/api/serenity/public'

import { Storefront }                   from '../../storefront.js'
import { storefront }                   from '../../request.js'

type Params = { params: Promise<{ id: string }> }
const load = cache(async (id: string) => {
  const { client, context, props } = await storefront()
  const { data } = await client.query({
    query: document,
    variables: { filters: { id: [id] } },
    context,
  })
  const item = data?.projects.rows.find((row) => row.id === id)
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
  return <Storefront {...props()} projectId={id} />
}

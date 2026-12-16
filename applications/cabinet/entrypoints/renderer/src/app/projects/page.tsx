import { notFound }              from 'next/navigation'

import { OrdersPage }            from '@collaboration/client/project/orders'
import { CabinetOrdersDocument } from '@serenity/api/serenity/public'
import { metadata }              from '@collaboration/client/project/orders'
import { link }                  from '@collaboration/client/project/orders'
import { orders }                from '@collaboration/client/project/orders'
import { selection }             from '@collaboration/client/project/orders'

import { CabinetLayout }         from '../layout/view.js'
import { links }                 from '../session.js'
import { session }               from '../session.js'

export { metadata }

type Params = Promise<{ page?: Array<string> | string; status?: Array<string> | string }>

export default async function Projects({ searchParams }: { searchParams: Params }) {
  const selected = selection(await searchParams)
  const path = link(selected.status, selected.page)
  const { client, member } = await session(path)
  if (member.profile?.type !== 'customer') notFound()
  const { data, error } = await client.query({
    query: CabinetOrdersDocument,
    fetchPolicy: 'no-cache',
    errorPolicy: 'all',
    context: {
      fetchOptions: { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000) },
    },
  })
  const nav = links()
  return (
    <CabinetLayout member={member} links={nav} orders={selected.status}>
      <OrdersPage
        data={error ? null : orders(member.id, data, selected)}
        site={nav.site}
        retry={path}
      />
    </CabinetLayout>
  )
}

import { notFound }               from 'next/navigation'

import { MyRepliesPage }          from '@collaboration/client/project/my-replies'
import { CabinetRepliesDocument } from '@serenity/api/serenity/public'
import { metadata }               from '@collaboration/client/project/my-replies'
import { link }                   from '@collaboration/client/project/my-replies'
import { replies }                from '@collaboration/client/project/my-replies'
import { selection }              from '@collaboration/client/project/my-replies'

import { CabinetLayout }          from '../layout/view.js'
import { links }                  from '../session.js'
import { session }                from '../session.js'

export { metadata }

type Params = Promise<{ page?: Array<string> | string; status?: Array<string> | string }>

export default async function Replies({ searchParams }: { searchParams: Params }) {
  const selected = selection(await searchParams)
  const path = link(selected.status, selected.page)
  const { client, member } = await session(path)
  if (member.profile?.type !== 'specialist') notFound()
  const { data, error } = await client.query({
    query: CabinetRepliesDocument,
    fetchPolicy: 'no-cache',
    errorPolicy: 'all',
    context: {
      fetchOptions: { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000) },
    },
  })
  const nav = links()
  return (
    <CabinetLayout member={member} links={nav} replies={selected.status}>
      <MyRepliesPage
        data={error ? null : replies(member.id, data, selected)}
        site={nav.site}
        retry={path}
      />
    </CabinetLayout>
  )
}

import { notFound }                from 'next/navigation'

import { IncomingPage }            from '@collaboration/client/project/incoming'
import { IncomingRepliesDocument } from '@serenity/api/serenity/public'
import { metadata }                from '@collaboration/client/project/incoming'
import { incoming }                from '@collaboration/client/project/incoming'

import { CabinetLayout }           from '../../../layout/view.js'
import { links }                   from '../../../session.js'
import { session }                 from '../../../session.js'

export { metadata }

export default async function ProjectReplies({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const path = `/projects/${encodeURIComponent(id)}/replies`
  const { client, member } = await session(path)
  if (member.profile?.type !== 'customer') notFound()
  const { data, error } = await client.query({
    query: IncomingRepliesDocument,
    variables: { id },
    fetchPolicy: 'no-cache',
    errorPolicy: 'all',
    context: {
      fetchOptions: { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000) },
    },
  })
  const project = error ? null : incoming(member.id, id, data)
  if (!error && !project) notFound()
  const nav = links()
  return (
    <CabinetLayout member={member} links={nav} orders='all'>
      <IncomingPage project={project} site={nav.site} retry={path} />
    </CabinetLayout>
  )
}

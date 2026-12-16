import { notFound }      from 'next/navigation'

import { PortfolioPage } from '@collaboration/client/specialist/portfolio'

import { CabinetLayout } from '../layout/view.js'
import { upload }        from '../images/actions.js'
import { confirm }       from '../images/actions.js'
import { session }       from '../session.js'
import { links }         from '../session.js'
import { save }          from './actions.js'
import { works }         from './works.js'

export async function Editor({ id }: { id?: string }) {
  const path = id ? `/portfolio/${encodeURIComponent(id)}/edit` : '/portfolio/new'
  const { client, member } = await session(path)
  if (member.profile?.type !== 'specialist') notFound()
  const records = id ? await works(client, member.id, id) : []
  if (!records)
    return (
      <CabinetLayout member={member} portfolio links={links()}>
        <PortfolioPage works={null} />
      </CabinetLayout>
    )
  const work = records.find((item) => item.id === id)
  if (id && !work) notFound()
  return (
    <CabinetLayout portfolio member={member} links={links()}>
      <PortfolioPage
        key={`${member.id}:${id ?? 'new'}`}
        work={work}
        actions={{
          upload: upload.bind(null, member.id, 'specialist'),
          confirm: confirm.bind(null, member.id, 'specialist'),
          save: save.bind(null, member.id, id ?? null),
        }}
      />
    </CabinetLayout>
  )
}

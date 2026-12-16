import { notFound }              from 'next/navigation'

import { DraftPage }             from '@collaboration/client/project/draft'
import { DraftServicesDocument } from '@serenity/api/serenity/public'

import { CabinetLayout }         from '../layout/view.js'
import { confirm }               from '../images/actions.js'
import { upload }                from '../images/actions.js'
import { session }               from '../session.js'
import { links }                 from '../session.js'
import { publish }               from './actions.js'
import { save }                  from './actions.js'
import { ownedDraft }            from './owned-draft.js'

export async function Editor({ id }: { id?: string }) {
  const path = id ? `/projects/${encodeURIComponent(id)}/edit` : '/projects/new'
  const { client, member } = await session(path)
  if (member.profile?.type !== 'customer') notFound()
  const draft = id ? await ownedDraft(client, member.id, id) : undefined
  if (id && !draft) notFound()
  const services = draft
    ? undefined
    : await client.query({ query: DraftServicesDocument, fetchPolicy: 'no-cache' })
  const groups = services?.data?.categoryGroups.rows.filter((group) => group.children.length) ?? []
  const { firstName, lastName } = member.profile.personalInformation
  return (
    <CabinetLayout member={member} links={links()} editor={id ? 'edit' : 'create'}>
      <DraftPage
        key={`${member.id}:${id ?? 'new'}`}
        draft={draft}
        groups={groups}
        contact={{
          name: `${firstName} ${lastName}`.trim(),
          phone: member.profile.contactInformation?.phone?.number ?? '',
        }}
        actions={{
          upload: upload.bind(null, member.id, 'customer'),
          confirm: confirm.bind(null, member.id, 'customer'),
          save: save.bind(null, member.id, id ?? null),
          publish: draft ? publish.bind(null, member.id, draft.id) : undefined,
        }}
      />
    </CabinetLayout>
  )
}

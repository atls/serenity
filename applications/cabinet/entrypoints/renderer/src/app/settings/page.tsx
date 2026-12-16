import { SpecialistSettings }        from '@collaboration/client/specialist/settings'
import { SettingsPage }              from '@identity/client/account/settings'
import { CabinetSpecialistDocument } from '@serenity/api/serenity/public'
import { metadata }                  from '@identity/client/account/settings'

import { CabinetLayout }             from '../layout/view.js'
import { session }                   from '../session.js'
import { links }                     from '../session.js'
import { saveProfessional }          from './actions.js'
import { save }                      from './actions.js'
import { upload }                    from './actions.js'

export { metadata }

export default async function Settings() {
  const { client, member } = await session()
  const specialist = member.profile?.type === 'specialist'
  const { data } = specialist
    ? await client.query({
        query: CabinetSpecialistDocument,
        fetchPolicy: 'no-cache',
        context: {
          fetchOptions: {
            cache: 'no-store',
            redirect: 'error',
            signal: AbortSignal.timeout(10000),
          },
        },
      })
    : { data: undefined }
  if (
    specialist &&
    (data?.me?.id !== member.id || (data.me.member && data.me.member.id !== member.id))
  )
    throw new Error('Professional settings unavailable')
  return (
    <CabinetLayout member={member} links={links()}>
      <SettingsPage
        key={member.id}
        member={member}
        actions={{
          save: data
            ? saveProfessional.bind(
                null,
                member.id,
                Boolean(data.me?.member?.specialisation?.main?.length)
              )
            : save.bind(null, member.id),
          upload: upload.bind(null, member.id),
        }}
      >
        {data && <SpecialistSettings data={data} />}
      </SettingsPage>
    </CabinetLayout>
  )
}

import { SettingsPage }  from '@identity/client/account/settings'
import { metadata }      from '@identity/client/account/settings'

import { CabinetLayout } from '../layout/view.js'
import { session }       from '../session.js'
import { links }         from '../session.js'
import { save }          from './actions.js'
import { upload }        from './actions.js'

export { metadata }

export default async function Settings() {
  const { member } = await session()
  return (
    <CabinetLayout member={member} links={links()}>
      <SettingsPage
        member={member}
        actions={{ save: save.bind(null, member.id), upload: upload.bind(null, member.id) }}
      />
    </CabinetLayout>
  )
}

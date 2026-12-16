import type { ProfileActions } from './model/actions.js'
import type { Member }         from './model/member.js'

import { Profile }             from './fragments/profile/fragment.js'

export function SettingsPage({ member, actions }: { member: Member; actions: ProfileActions }) {
  return <Profile key={member.id} member={member} actions={actions} />
}

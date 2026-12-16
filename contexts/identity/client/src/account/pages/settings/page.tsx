import type { ProfileActions } from './model/actions.js'
import type { Member }         from './model/member.js'

import { ProfileFragment }     from './fragments/profile/fragment.js'

export function SettingsPage({ member, actions }: { member: Member; actions: ProfileActions }) {
  return <ProfileFragment member={member} actions={actions} />
}

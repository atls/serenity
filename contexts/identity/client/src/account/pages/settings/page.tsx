import type { ReactNode }      from 'react'

import type { ProfileActions } from './model/actions.js'
import type { Member }         from './model/member.js'

import { ProfileFragment }     from './fragments/profile/fragment.js'

export function SettingsPage({
  member,
  actions,
  children,
}: {
  member: Member
  actions: ProfileActions
  children?: ReactNode
}) {
  return (
    <ProfileFragment member={member} actions={actions}>
      {children}
    </ProfileFragment>
  )
}

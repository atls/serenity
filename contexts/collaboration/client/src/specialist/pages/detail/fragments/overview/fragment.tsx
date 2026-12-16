'use client'

import type { SpecialistsQuery } from '@serenity/api/serenity/public'

import { Column }                from '@ui/layout'
import { Layout }                from '@ui/layout'

import Profile                   from '../profile/fragment.js'

export function Overview({
  specialist,
}: {
  specialist: SpecialistsQuery['specialists']['rows'][number]
}) {
  return (
    <Column>
      <Profile
        {...specialist}
        specialisation={specialist.specialisation ?? undefined}
        interaction={specialist.interaction ?? undefined}
      />
      <Layout flexBasis={[40, 60, 80]} />
    </Column>
  )
}

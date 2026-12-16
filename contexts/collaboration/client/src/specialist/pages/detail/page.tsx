import type { SpecialistsQuery } from '@serenity/api/serenity/public'

import React                     from 'react'

import { Profile }               from './fragments/profile/fragment.js'

export function SpecialistPage({
  specialist,
}: {
  specialist: SpecialistsQuery['specialists']['rows'][number]
}) {
  return <Profile specialist={specialist} />
}

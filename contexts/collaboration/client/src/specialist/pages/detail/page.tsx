import type { SpecialistsQuery } from '@serenity/api/serenity/public'

import { Overview }              from './fragments/overview/fragment.js'

export function SpecialistPage({
  specialist,
}: {
  specialist: SpecialistsQuery['specialists']['rows'][number]
}) {
  return <Overview specialist={specialist} />
}

import type { SpecialistsQuery } from '@serenity/api/serenity/public'
export type Specialist = SpecialistsQuery['specialists']['rows'][number]
export type Work = Specialist['portfolio'][number]

import type { CabinetProfileQuery } from '@serenity/api/serenity/public'

export type Member = NonNullable<CabinetProfileQuery['me']>

import type { CabinetWorksQuery } from '@serenity/api/serenity/public'

export type Work = NonNullable<CabinetWorksQuery['me']>['portfolio'][number]

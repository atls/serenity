import type { CabinetDraftQuery }  from '@serenity/api/serenity/public'
import type { CreateProjectInput } from '@serenity/api/serenity/public'
import type { DraftServicesQuery } from '@serenity/api/serenity/public'

import type { UploadActions }      from '../../../../image/features/attachments/index.js'

export type Draft = NonNullable<CabinetDraftQuery['me']>['projects'][number]
export interface EditorProps {
  draft?: Draft
  groups: DraftServicesQuery['categoryGroups']['rows']
  contact: { name: string; phone: string }
  actions: UploadActions & {
    save: (input: CreateProjectInput) => Promise<string | null>
    publish?: () => Promise<string | null>
  }
}

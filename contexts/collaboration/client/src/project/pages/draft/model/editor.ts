import type { CabinetDraftQuery }  from '@serenity/api/serenity/public'
import type { CreateProjectInput } from '@serenity/api/serenity/public'
import type { DraftServicesQuery } from '@serenity/api/serenity/public'

export type Draft = NonNullable<CabinetDraftQuery['me']>['projects'][number]
export interface EditorProps {
  draft?: Draft
  groups: DraftServicesQuery['categoryGroups']['rows']
  contact: { name: string; phone: string }
  actions: {
    upload: (name: string, type: string) => Promise<{ id: string; url: string }>
    confirm: (id: string) => Promise<boolean>
    save: (input: CreateProjectInput) => Promise<string | null>
  }
}

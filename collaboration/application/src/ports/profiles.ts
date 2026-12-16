import type { FormOfWork }  from '@collaboration/domain'
import type { AccountType } from '@collaboration/domain'

export interface SpecialistProfile {
  id: string
  description: string | null
  interaction: { formOfWork: FormOfWork; name?: string; numberOfEmployees?: string }
  specialisation: { main: Array<string> | null; additional: Array<string> | null }
  rating: number
  reviewCount: number
  completedProjects: number
  account: { type: AccountType; replyLimited: boolean }
}

export interface Profiles {
  find: (ids?: Array<string>, offset?: number, limit?: number) => Promise<Array<SpecialistProfile>>
}

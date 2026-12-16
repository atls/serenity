import type { BeginningOfWork } from '@collaboration/domain'

export interface ProjectDetails {
  customerId: string
  name: string
  address: string
  beginningOfWork: BeginningOfWork
  budget: number
  legalEntitiesOnly: boolean
  photos: Array<string>
  worksheet: string
  description?: string
}

import type { Profile } from '../profile.js'

export interface Directory {
  find: (identityId: string) => Promise<Profile | null>
  batch: (ids: ReadonlyArray<string>) => Promise<ReadonlyArray<Profile>>
  page: (limit: number, after?: string) => Promise<ReadonlyArray<Profile>>
}

import type { Directory } from './ports/directory.js'
import type { Profile }   from './profile.js'

import { publicProfile }  from './profile.js'
import { ownProfile }     from './profile.js'

const publicUser = (row: Profile) => ({ id: row.identityId, profile: publicProfile(row) })

export class ReadProfiles {
  constructor(private readonly directory: Directory) {}

  async own(identityId: string) {
    const row = await this.directory.find(identityId)
    return row?.identityId === identityId
      ? { id: identityId, profile: ownProfile(row) }
      : { id: identityId }
  }

  async batch(requested: ReadonlyArray<string>) {
    const ids = [...new Set(requested.filter(Boolean))]
    if (!ids.length) return []
    const rows = await this.directory.batch(ids)
    const found = new Map(rows.map((row) => [row.identityId, publicUser(row)]))
    return ids.flatMap((id) => found.get(id) ?? [])
  }

  async page(take: number, after?: string) {
    const result = await this.directory.page(take + 1, after)
    const rows = result.slice(0, take).map(publicUser)
    const hasNext = result.length > take
    return { rows, pageInfo: { hasNext }, nextCursor: hasNext ? rows.at(-1)?.id : undefined }
  }
}

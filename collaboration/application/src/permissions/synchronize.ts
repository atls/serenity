import type { Relations } from './ports/relations.js'
import type { Roles }     from './ports/roles.js'
import type { Snapshots } from './ports/snapshot.js'

import { orderRelations } from './relations.js'

export class PermissionSynchronizer {
  constructor(
    private readonly snapshots: Snapshots,
    private readonly profiles: Roles,
    private readonly relations: Relations
  ) {}

  async refresh() {
    return this.snapshots.publish(async ({ projects, replies, discussions, chats }) => {
      const roles = await this.profiles.read()
      await this.relations.synchronize(orderRelations(roles, projects, replies, discussions, chats))
    })
  }
}

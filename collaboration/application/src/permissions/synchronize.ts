import type { Relations }  from './ports/relations.js'
import type { Roles }      from './ports/roles.js'
import type { Snapshots }  from './ports/snapshot.js'
import type { Role }       from './relations.js'

import { marketplaceRole } from './relations.js'
import { orderRelations }  from './relations.js'

export class PermissionSynchronizer {
  constructor(
    private readonly snapshots: Snapshots,
    private readonly profiles: Roles,
    private readonly relations: Relations
  ) {}

  async ensureRole(user: string, expected: Role) {
    return this.snapshots.role(async () => {
      const current = await this.profiles.read([user])
      if (current.get(user) !== expected) return false
      await this.relations.replace([marketplaceRole(user, expected)])
      return true
    })
  }

  async orderChanged(id: string, replyId?: string) {
    return this.snapshots.order(id, replyId, async ({ projects, replies, discussions }) => {
      const ids = [
        ...projects.map((project) => project.customerId),
        ...replies.map((reply) => reply.specialistId),
      ]
      const roles = await this.profiles.read(ids)
      const tuples = orderRelations(roles, projects, replies, discussions, []).filter(
        (row) => row.namespace !== 'Marketplace'
      )
      if (!tuples.some((row) => row.relation === 'owner')) return false
      if (replies.length && !tuples.some((row) => row.namespace === 'Discussion')) return false
      if (replyId) {
        await this.relations.replace(tuples.filter((tuple) => tuple.namespace !== 'Project'))
      } else {
        await this.relations.replace(tuples.filter((tuple) => tuple.namespace === 'Project'))
      }
      return true
    })
  }

  async chatCreated(id: string) {
    return this.snapshots.chat(id, async (chat, discussion) => {
      const roles = await this.profiles.read([chat.customerId, chat.specialistId])
      const participants = orderRelations(roles, [], [], [discussion], [chat]).filter(
        (row) => row.namespace === 'Discussion'
      )
      if (!participants.length) return false
      await this.relations.include(participants)
      return true
    })
  }

  async refresh() {
    return this.snapshots.publish(async ({ projects, replies, discussions, chats }) => {
      const roles = await this.profiles.read()
      await this.relations.synchronize(orderRelations(roles, projects, replies, discussions, chats))
    })
  }
}

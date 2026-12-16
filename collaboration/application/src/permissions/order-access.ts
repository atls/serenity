import type { Role }              from './relations.js'

import { Inject }                 from '@nestjs/common'
import { Injectable }             from '@nestjs/common'

import { AccessDeniedError }      from './errors/access-denied.error.js'
import { KetoRelations }          from './keto-relations.js'
import { PermissionSynchronizer } from './permission-synchronizer.js'
import { ProfileRoles }           from './profile-roles.js'
import { marketplace }            from './relations.js'
import { prefix }                 from './relations.js'

interface Participants {
  customerId: string
  specialistId: string
}

@Injectable()
export class OrderAccess {
  constructor(
    @Inject(PermissionSynchronizer) private readonly permissions: PermissionSynchronizer,
    @Inject(ProfileRoles) private readonly profiles: ProfileRoles,
    @Inject(KetoRelations) private readonly keto: KetoRelations
  ) {}

  async role(user: string, expected: Role) {
    if (!user) return false
    const roles = await this.profiles.read([user])
    if (roles.get(user) !== expected) return false
    const permission = expected === 'customer' ? 'createProject' : 'offerService'
    if (await this.keto.allows('Marketplace', marketplace, permission, user)) return true
    if (!(await this.permissions.ensureRole(user, expected))) return false
    return this.keto.allows('Marketplace', marketplace, permission, user)
  }

  async project(
    user: string,
    project: { id: string; customerId: string },
    action: 'choose' | 'edit' | 'reply' | 'respond'
  ) {
    const owner = action === 'choose' || action === 'edit'
    if ((user === project.customerId) !== owner) return false
    return this.keto.allows('Project', prefix + project.id, action, user)
  }

  async reply(id: string, user: string) {
    return this.keto.allows('Reply', prefix + id, 'read', user)
  }

  async discussion(thread: Participants & { id: string }, user: string, action: 'read' | 'send') {
    if (user !== thread.customerId && user !== thread.specialistId) return false
    return this.keto.allows('Discussion', prefix + thread.id, action, user)
  }

  async participants({ customerId, specialistId }: Participants) {
    if (!customerId || !specialistId || customerId === specialistId) return false
    const roles = await this.profiles.read([customerId, specialistId])
    return roles.get(customerId) === 'customer' && roles.get(specialistId) === 'specialist'
  }
}

export function requireAccess(allowed: boolean): asserts allowed {
  if (!allowed) throw new AccessDeniedError()
}

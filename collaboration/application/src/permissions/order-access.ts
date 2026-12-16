import type { Role }              from './relations.js'

import { Inject }                 from '@nestjs/common'
import { Injectable }             from '@nestjs/common'

import { AccessDeniedError }      from './errors/access-denied.js'
import { Relations }              from './ports/relations.js'
import { Roles }                  from './ports/roles.js'
import { PermissionSynchronizer } from './synchronize.js'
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
    @Inject(Roles) private readonly profiles: Roles,
    @Inject(Relations) private readonly relations: Relations
  ) {}

  async role(user: string, expected: Role) {
    if (!user) return false
    const roles = await this.profiles.read([user])
    if (roles.get(user) !== expected) return false
    const permission = expected === 'customer' ? 'createProject' : 'offerService'
    const allowed = await this.relations.allows('Marketplace', marketplace, permission, user)
    if (allowed !== false) return allowed === true
    try {
      if (!(await this.permissions.ensureRole(user, expected))) return false
    } catch {
      return false
    }
    return (await this.relations.allows('Marketplace', marketplace, permission, user)) === true
  }

  async project(
    user: string,
    project: { id: string; customerId: string },
    action: 'choose' | 'edit' | 'reply' | 'respond'
  ) {
    const owner = action === 'choose' || action === 'edit'
    if ((user === project.customerId) !== owner) return false
    return (await this.relations.allows('Project', prefix + project.id, action, user)) === true
  }

  async reply(id: string, user: string) {
    return (await this.relations.allows('Reply', prefix + id, 'read', user)) === true
  }

  async discussion(thread: Participants & { id: string }, user: string, action: 'read' | 'send') {
    if (user !== thread.customerId && user !== thread.specialistId) return false
    return (await this.relations.allows('Discussion', prefix + thread.id, action, user)) === true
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

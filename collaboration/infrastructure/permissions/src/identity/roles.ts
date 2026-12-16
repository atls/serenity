import type { Role }         from '@collaboration/application/permissions/ports'
import type { Roles }        from '@collaboration/application/permissions/ports'
import type { ClientGrpc }   from '@nestjs/microservices'
import type { identity }     from '@protos/interfaces'

import { Inject }            from '@nestjs/common'
import { Injectable }        from '@nestjs/common'
import { firstValueFrom }    from 'rxjs'
import { timeout }           from 'rxjs'

import { IdentityPageError } from './errors/incomplete-page.js'

export const identityClient = Symbol('IdentityService')

@Injectable()
export class ProfileRoles implements Roles {
  constructor(@Inject(identityClient) private readonly client: ClientGrpc) {}

  async read(ids?: Array<string>): Promise<Map<string, Role>> {
    const identityService = this.client.getService<identity.IdentityService>('IdentityService')
    const roles = new Map<string, Role>()
    const seen = new Set<string>()
    const take = 100
    const load = async (offset: number): Promise<void> => {
      const { rows, pageInfo } = await firstValueFrom(
        identityService
          .getUsers({ pager: { offset, take }, ...(ids ? { filters: { id: ids } } : {}) })
          .pipe(timeout(5000))
      )
      if (!rows || !pageInfo || (pageInfo.hasNext && !rows.length)) {
        throw new IdentityPageError()
      }
      for (const { id, profile } of rows) {
        if (!id || seen.has(id)) throw new IdentityPageError()
        seen.add(id)
        if (profile?.type === 'customer' || profile?.type === 'specialist') {
          roles.set(id, profile.type)
        }
      }
      if (pageInfo.hasNext) await load(offset + rows.length)
    }
    await load(0)
    return roles
  }
}

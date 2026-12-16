import type { ClientGrpc } from '@nestjs/microservices'
import type { identity }   from '@protos/interfaces'

import { Inject }          from '@nestjs/common'
import { Injectable }      from '@nestjs/common'
import { firstValueFrom }  from 'rxjs'
import { timeout }         from 'rxjs'

export const identityClient = Symbol('IdentityService')

@Injectable()
export class ProfileRoles {
  constructor(@Inject(identityClient) private readonly client: ClientGrpc) {}

  async isSpecialist(id: string) {
    if (!id) return false
    const service = this.client.getService<identity.IdentityService>('IdentityService')
    const { rows } = await firstValueFrom(
      service.getUsers({ filters: { id: [id] } }).pipe(timeout(5000))
    )
    return rows?.length === 1 && rows[0].id === id && rows[0].profile?.type === 'specialist'
  }
}

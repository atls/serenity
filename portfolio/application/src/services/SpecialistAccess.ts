import type { ClientGrpc }            from '@nestjs/microservices'
import type { identity }              from '@protos/interfaces'

import { Inject }                     from '@nestjs/common'
import { Injectable }                 from '@nestjs/common'
import { firstValueFrom }             from 'rxjs'
import { timeout }                    from 'rxjs'

import { PortfolioAccessDeniedError } from './errors/portfolio-access-denied.error.js'

export const identityClient = Symbol('IdentityService')

@Injectable()
export class SpecialistAccess {
  constructor(@Inject(identityClient) private readonly client: ClientGrpc) {}

  async requireSpecialist(id: string) {
    if (!id) throw new PortfolioAccessDeniedError()
    const service = this.client.getService<identity.IdentityService>('IdentityService')
    const { rows } = await firstValueFrom(
      service.getUsers({ filters: { id: [id] } }).pipe(timeout(5000))
    )
    if (rows?.length !== 1 || rows[0].id !== id || rows[0].profile?.type !== 'specialist')
      throw new PortfolioAccessDeniedError()
  }
}

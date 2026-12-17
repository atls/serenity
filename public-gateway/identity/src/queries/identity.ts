import type { ClientGrpc } from '@nestjs/microservices'

import { Injectable }      from '@nestjs/common'
import { OnModuleInit }    from '@nestjs/common'
import { Context }         from '@nestjs/graphql'
import { Query }           from '@nestjs/graphql'
import { Client }          from '@nestjs/microservices'
import { firstValueFrom }  from 'rxjs'

import { clientOptions }   from '@protos/identity'
import { identity }        from '@protos/interfaces'

import { User }            from '../types/index.js'

@Injectable()
export class IdentityQueries implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private identityService: identity.IdentityService

  @Query(() => User, { nullable: true })
  async me(
    @Context('user') user?: string | null,
    @Context('email') email?: { address: string; verified: boolean } | null
  ) {
    if (!user) return null
    const account = await firstValueFrom(this.identityService.getOwnProfile({ identityId: user }))
    if (account.id !== user) throw new Error('Profile identity mismatch')
    return { id: user, email, profile: account.profile ?? null }
  }

  onModuleInit() {
    this.identityService = this.client.getService<identity.IdentityService>('IdentityService')
  }
}

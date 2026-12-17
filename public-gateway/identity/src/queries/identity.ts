import type { ClientGrpc } from '@nestjs/microservices'

import { Injectable }      from '@nestjs/common'
import { OnModuleInit }    from '@nestjs/common'
import { Context }         from '@nestjs/graphql'
import { Query }           from '@nestjs/graphql'
import { Client }          from '@nestjs/microservices'
import { map }             from 'rxjs'

import { clientOptions }   from '@protos/identity'
import { identity }        from '@protos/interfaces'

import { User }            from '../types/index.js'

@Injectable()
export class IdentityQueries implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private identityService: identity.IdentityService

  @Query(() => User, { nullable: true })
  me(@Context('user') user?: string | null) {
    if (!user) return null

    return this.identityService
      .getUsers({ filters: { id: [user] } })
      .pipe(map(({ rows }) => rows?.find(({ id }) => id === user) ?? null))
  }

  onModuleInit() {
    this.identityService = this.client.getService<identity.IdentityService>('IdentityService')
  }
}

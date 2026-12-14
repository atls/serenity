import type { ClientGrpc } from '@nestjs/microservices'

import { Injectable }      from '@nestjs/common'
import { ResolveField }    from '@nestjs/graphql'
import { Resolver }        from '@nestjs/graphql'
import { Root }            from '@nestjs/graphql'
import { Client }          from '@nestjs/microservices'
import { map }             from 'rxjs'

import { clientOptions }   from '@protos/collaboration'
import { collaboration }   from '@protos/interfaces'

import { User }            from '../types/index.js'

@Injectable()
@Resolver(() => User)
export class MemberResolver {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private collaborationService: collaboration.CollaborationService

  @ResolveField()
  member(
    @Root()
    user: User
  ) {
    return this.collaborationService
      .getSpecialists({ filters: { id: [user.id] } })
      .pipe(map((data) => data.rows?.[0] ?? null))
  }

  onModuleInit() {
    this.collaborationService =
      this.client.getService<collaboration.CollaborationService>('CollaborationService')
  }
}

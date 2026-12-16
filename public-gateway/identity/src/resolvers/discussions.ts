import type { ClientGrpc } from '@nestjs/microservices'
import type { identity }   from '@protos/interfaces'

import { Injectable }      from '@nestjs/common'
import { OnModuleInit }    from '@nestjs/common'
import { ResolveField }    from '@nestjs/graphql'
import { Resolver }        from '@nestjs/graphql'
import { Root }            from '@nestjs/graphql'
import { Client }          from '@nestjs/microservices'
import { map }             from 'rxjs'

import { Discussion }      from '@public-gateway/collaboration'
import { clientOptions }   from '@protos/collaboration'
import { collaboration }   from '@protos/interfaces'
import { participant }     from '@public-gateway/collaboration'

import { User }            from '../types/index.js'
import { ownerOnly }       from '../middleware/owner-only.js'

@Injectable()
@Resolver(() => User)
export class DiscussionsResolver implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private collaborationService: collaboration.CollaborationService

  @ResolveField(() => [Discussion], { middleware: [ownerOnly] })
  discussions(
    @Root()
    user: identity.User & { id: string }
  ) {
    const filters: collaboration.DiscussionsFilter = {}

    if (user.profile?.type === 'specialist') {
      filters.specialistId = [user.id]
    } else if (user.profile?.type === 'customer') {
      filters.customerId = [user.id]
    } else {
      return []
    }

    return this.collaborationService
      .getChatDiscussions({ filters }, participant(user.id))
      .pipe(map((data) => data.rows ?? []))
  }

  onModuleInit() {
    this.collaborationService =
      this.client.getService<collaboration.CollaborationService>('CollaborationService')
  }
}

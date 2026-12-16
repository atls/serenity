import type { ClientGrpc } from '@nestjs/microservices'

import { Injectable }      from '@nestjs/common'
import { OnModuleInit }    from '@nestjs/common'
import { Args }            from '@nestjs/graphql'
import { ResolveField }    from '@nestjs/graphql'
import { Resolver }        from '@nestjs/graphql'
import { Root }            from '@nestjs/graphql'
import { ID }              from '@nestjs/graphql'
import { Client }          from '@nestjs/microservices'
import { map }             from 'rxjs'

import { Reply }           from '@public-gateway/collaboration'
import { clientOptions }   from '@protos/collaboration'
import { collaboration }   from '@protos/interfaces'
import { participant }     from '@public-gateway/collaboration'

import { User }            from '../types/index.js'
import { ownerOnly }       from '../middleware/owner-only.js'

@Injectable()
@Resolver(() => User)
export class RepliesResolver implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private collaborationService: collaboration.CollaborationService

  @ResolveField(() => [Reply], { middleware: [ownerOnly] })
  replies(
    @Root()
    user: User,
    @Args({ name: 'id', nullable: true, type: () => ID })
    id: string,
    @Args({ name: 'projectId', nullable: true, type: () => ID })
    projectId: string
  ) {
    return this.collaborationService
      .getReplies(
        {
          filters: {
            id: id ? [id] : null,
            specialistId: [user.id],
            projectId: projectId ? [projectId] : null,
          },
        },
        participant(user.id)
      )
      .pipe(map((data) => data.rows ?? []))
  }

  onModuleInit() {
    this.collaborationService =
      this.client.getService<collaboration.CollaborationService>('CollaborationService')
  }
}

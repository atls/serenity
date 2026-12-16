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

import { Project }         from '@public-gateway/collaboration'
import { clientOptions }   from '@protos/collaboration'
import { collaboration }   from '@protos/interfaces'
import { participant }     from '@public-gateway/collaboration'

import { User }            from '../types/index.js'
import { ownerOnly }       from '../middleware/owner-only.js'

@Injectable()
@Resolver(() => User)
export class ProjectsResolver implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private collaborationService: collaboration.CollaborationService

  @ResolveField(() => [Project], { middleware: [ownerOnly] })
  projects(
    @Root()
    user: User,
    @Args({ name: 'id', nullable: true, type: () => ID })
    id: string
  ) {
    return this.collaborationService
      .getProjects(
        { filters: { customerId: [user.id], id: id ? [id] : null } },
        participant(user.id)
      )
      .pipe(map((data) => data.rows ?? []))
  }

  onModuleInit() {
    this.collaborationService =
      this.client.getService<collaboration.CollaborationService>('CollaborationService')
  }
}

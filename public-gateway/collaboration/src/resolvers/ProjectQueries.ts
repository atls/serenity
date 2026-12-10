import type { ClientGrpc }   from '@nestjs/microservices'

import { Injectable }        from '@nestjs/common'
import { OnModuleInit }      from '@nestjs/common'
import { Args }              from '@nestjs/graphql'
import { Query }             from '@nestjs/graphql'
import { Int }               from '@nestjs/graphql'
import { Client }            from '@nestjs/microservices'

import { OffsetToPagerPipe } from '@public-gateway/utils'
import { Pager }             from '@public-gateway/utils'
import { clientOptions }     from '@protos/collaboration'
import { collaboration }     from '@protos/interfaces'

import { ProjectsFilter }    from '../inputs/index.js'
import { ProjectsList }      from '../types/index.js'

@Injectable()
export class ProjectQueries implements OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private collaborationService: collaboration.CollaborationService

  @Query((returns) => ProjectsList)
  projects(
    @Args({ name: 'offset', nullable: true, type: () => Int as any }, new OffsetToPagerPipe())
    pager: Pager,

    @Args({ name: 'filters', nullable: true, type: () => ProjectsFilter })
    filters: ProjectsFilter
  ) {
    return this.collaborationService.getProjects({ pager, filters })
  }

  onModuleInit() {
    this.collaborationService =
      this.client.getService<collaboration.CollaborationService>('CollaborationService')
  }
}

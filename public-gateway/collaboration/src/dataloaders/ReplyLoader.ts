import type { ClientGrpc } from '@nestjs/microservices'

import { NestDataLoader }  from '@atls/nestjs-dataloader'
import { Injectable }      from '@nestjs/common'
import { OnModuleInit }    from '@nestjs/common'
import { Client }          from '@nestjs/microservices'
import { firstValueFrom }  from 'rxjs'
import { map }             from 'rxjs'
import DataLoader          from 'dataloader'

import { clientOptions }   from '@protos/collaboration'
import { collaboration }   from '@protos/interfaces'

@Injectable()
export class ReplyLoader implements NestDataLoader, OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private collaborationService: collaboration.CollaborationService

  onModuleInit() {
    this.collaborationService =
      this.client.getService<collaboration.CollaborationService>('CollaborationService')
  }

  getReplies = async (projectId: Array<string>) => {
    const replies = await firstValueFrom(
      this.collaborationService
        .getReplies({ filters: { projectId } })
        .pipe(map((data) => data.rows))
    )

    return projectId.map((id) => (replies ?? []).filter((reply) => reply.projectId === id))
  }

  generateDataLoader() {
    return new DataLoader(async (ids: ReadonlyArray<string>) => this.getReplies([...ids]))
  }
}

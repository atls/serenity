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

import { participant }     from '../participant.js'

interface ReplyKey {
  id: string
  user: string
}

@Injectable()
export class ReplyLoader implements NestDataLoader, OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private collaborationService: collaboration.CollaborationService

  onModuleInit() {
    this.collaborationService =
      this.client.getService<collaboration.CollaborationService>('CollaborationService')
  }

  getReplies = async (keys: ReadonlyArray<ReplyKey>) => {
    const user = keys[0]?.user
    if (!user || keys.some((key) => key.user !== user)) return keys.map(() => [])
    const projectId = keys.map((key) => key.id)
    const replies = await firstValueFrom(
      this.collaborationService
        .getReplies({ filters: { projectId } }, participant(user))
        .pipe(map((data) => data.rows))
    )

    return projectId.map((id) => (replies ?? []).filter((reply) => reply.projectId === id))
  }

  generateDataLoader() {
    return new DataLoader(this.getReplies)
  }
}

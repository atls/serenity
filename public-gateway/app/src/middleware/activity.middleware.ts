import type { ClientGrpc }      from '@nestjs/microservices'
import type { IncomingMessage } from 'node:http'

import { Injectable }           from '@nestjs/common'
import { Logger }               from '@nestjs/common'
import { NestMiddleware }       from '@nestjs/common'
import { OnModuleInit }         from '@nestjs/common'
import { Client }               from '@nestjs/microservices'
import { firstValueFrom }       from 'rxjs'

import { clientOptions }        from '@protos/hits'
import { hits }                 from '@protos/interfaces'

const lastActivity: Map<string, number> = new Map()

const needTrackActivity = (id: string) => {
  const previous = lastActivity.get(id)
  return previous === undefined || Date.now() - previous > 60 * 1000
}

@Injectable()
export class ActivityMiddleware implements NestMiddleware, OnModuleInit {
  @Client(clientOptions)
  private readonly client: ClientGrpc

  private readonly logger = new Logger(ActivityMiddleware.name)

  private hitsService: hits.HitsService

  onModuleInit() {
    this.hitsService = this.client.getService<hits.HitsService>('HitsService')
  }

  use = async (req: IncomingMessage, _res: unknown, next: () => void) => {
    const id = req.headers['x-user']
    if (typeof id === 'string' && id && needTrackActivity(id)) {
      try {
        await firstValueFrom(this.hitsService.trackActivity({ id }))

        lastActivity.set(id, Date.now())
      } catch {
        this.logger.warn('Could not track user activity')
      }
    }

    next()
  }
}

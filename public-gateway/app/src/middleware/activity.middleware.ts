import type { ClientGrpc }     from '@nestjs/microservices'

import type { SessionRequest } from './session.middleware.js'

import { Injectable }          from '@nestjs/common'
import { Logger }              from '@nestjs/common'
import { NestMiddleware }      from '@nestjs/common'
import { OnModuleInit }        from '@nestjs/common'
import { Inject }              from '@nestjs/common'
import { firstValueFrom }      from 'rxjs'

import { hits }                from '@protos/interfaces'

const lastActivity: Map<string, number> = new Map()

const needTrackActivity = (id: string) => {
  const previous = lastActivity.get(id)
  return previous === undefined || Date.now() - previous > 60 * 1000
}

@Injectable()
export class ActivityMiddleware implements NestMiddleware, OnModuleInit {
  private readonly logger = new Logger(ActivityMiddleware.name)

  private hitsService: hits.HitsService

  constructor(@Inject('HitsService') private readonly client: ClientGrpc) {}

  onModuleInit() {
    this.hitsService = this.client.getService<hits.HitsService>('HitsService')
  }

  async use(req: SessionRequest, _res: unknown, next: () => void) {
    const id = req.sessionUserId
    if (id && needTrackActivity(id)) {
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

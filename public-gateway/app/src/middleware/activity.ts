import type { ClientGrpc }     from '@nestjs/microservices'

import type { SessionRequest } from './session.js'

import { Injectable }          from '@nestjs/common'
import { Logger }              from '@nestjs/common'
import { NestMiddleware }      from '@nestjs/common'
import { OnModuleInit }        from '@nestjs/common'
import { Inject }              from '@nestjs/common'
import { firstValueFrom }      from 'rxjs'

import { hits }                from '@protos/interfaces'

const activityInterval = 60_000

@Injectable()
export class ActivityMiddleware implements NestMiddleware, OnModuleInit {
  private readonly logger = new Logger(ActivityMiddleware.name)

  private readonly activity = new Set<string>()

  private hitsService: hits.HitsService

  constructor(@Inject('HitsService') private readonly client: ClientGrpc) {}

  onModuleInit() {
    this.hitsService = this.client.getService<hits.HitsService>('HitsService')
  }

  async use(req: SessionRequest, _res: unknown, next: () => void) {
    const id = req.sessionUserId
    if (id && !this.activity.has(id)) {
      this.activity.add(id)
      try {
        await firstValueFrom(this.hitsService.trackActivity({ id }))
        setTimeout(() => {
          this.activity.delete(id)
        }, activityInterval).unref()
      } catch {
        this.activity.delete(id)
        this.logger.warn('Could not track user activity')
      }
    }

    next()
  }
}

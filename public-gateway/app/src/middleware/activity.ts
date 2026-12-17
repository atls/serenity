import type { ClientGrpc }     from '@nestjs/microservices'

import type { SessionRequest } from './session.js'

import { Injectable }          from '@nestjs/common'
import { Logger }              from '@nestjs/common'
import { NestMiddleware }      from '@nestjs/common'
import { OnModuleInit }        from '@nestjs/common'
import { Inject }              from '@nestjs/common'
import { timeout }             from 'rxjs'
import { firstValueFrom }      from 'rxjs'

import { hits }                from '@protos/interfaces'

import { activityLimits }      from '../config.js'

@Injectable()
export class ActivityMiddleware implements NestMiddleware, OnModuleInit {
  private readonly logger = new Logger(ActivityMiddleware.name)

  private readonly limits = activityLimits(process.env)

  private pending = 0

  private hitsService: hits.HitsService

  constructor(@Inject('HitsService') private readonly client: ClientGrpc) {}

  onModuleInit() {
    this.hitsService = this.client.getService<hits.HitsService>('HitsService')
  }

  use(
    { sessionUserId: id }: Pick<SessionRequest, 'sessionUserId'>,
    _res: unknown,
    next: () => void
  ) {
    if (id && this.pending < this.limits.concurrency)
      this.record(id).catch(() => {
        this.logger.warn('Could not track user activity')
      })
    next()
  }

  private async record(id: string) {
    this.pending += 1
    try {
      await firstValueFrom(
        this.hitsService.trackActivity({ id }).pipe(timeout(this.limits.timeoutMs))
      )
    } finally {
      this.pending -= 1
    }
  }
}

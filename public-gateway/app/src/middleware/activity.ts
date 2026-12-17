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

const minute = 60_000
const capacity = 10_000
const maxPending = 64

@Injectable()
export class ActivityMiddleware implements NestMiddleware, OnModuleInit {
  private readonly logger = new Logger(ActivityMiddleware.name)

  private readonly recent = new Map<string, number>()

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
    if (id && this.pending < maxPending && this.reserve(id, Date.now()))
      this.record(id).catch(() => {
        this.logger.warn('Could not track user activity')
      })
    next()
  }

  private reserve(id: string, now: number) {
    // Insertion order also orders expiry. Repeated reads do not extend the window.
    for (const [key, until] of this.recent) {
      if (until > now) break
      this.recent.delete(key)
    }
    if (this.recent.has(id) || this.recent.size >= capacity) return false
    this.recent.set(id, now + minute)
    return true
  }

  private async record(id: string) {
    this.pending += 1
    try {
      await firstValueFrom(this.hitsService.trackActivity({ id }).pipe(timeout(2000)))
    } finally {
      this.pending -= 1
    }
  }
}

import type { OnApplicationBootstrap } from '@nestjs/common'
import type { OnModuleDestroy }        from '@nestjs/common'

import { Inject }                      from '@nestjs/common'
import { Injectable }                  from '@nestjs/common'
import { Logger }                      from '@nestjs/common'

import { PermissionSynchronizer }      from '@collaboration/application/permissions'
import { Relations }                   from '@collaboration/application/permissions/ports'

@Injectable()
export class PermissionSchedule implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly logger = new Logger(PermissionSchedule.name)

  private timer?: ReturnType<typeof setTimeout>

  private active?: Promise<void>

  private stopped = false

  constructor(
    @Inject(Relations) private readonly relations: Relations,
    @Inject(PermissionSynchronizer) private readonly sync: PermissionSynchronizer
  ) {}

  onApplicationBootstrap() {
    if (this.relations.configured) this.schedule(0)
  }

  async onModuleDestroy() {
    this.stopped = true
    clearTimeout(this.timer)
    await this.active
  }

  private schedule(delay: number) {
    if (this.stopped) return
    this.timer = setTimeout(() => {
      this.active = this.sync
        .refresh()
        .then(() => {
          this.schedule(15000)
        })
        .catch((error: unknown) => {
          const reason = error instanceof Error ? error.name : 'Error'
          this.logger.warn(
            `Permission synchronization failed (${reason}), retrying from current records`
          )
          this.schedule(5000)
        })
    }, delay)
    this.timer.unref()
  }
}

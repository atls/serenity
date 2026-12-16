import type { PostgreSqlDriver }       from '@mikro-orm/postgresql'
import type { OnApplicationBootstrap } from '@nestjs/common'
import type { OnModuleDestroy }        from '@nestjs/common'

import { MikroORM }                    from '@mikro-orm/core'
import { Inject }                      from '@nestjs/common'
import { Injectable }                  from '@nestjs/common'
import { Logger }                      from '@nestjs/common'

import { ProjectPublished }            from '@collaboration/domain'

import { DomainEventPublisher }        from './domain.publisher.js'

const interval = 5000
const batchSize = 25

@Injectable()
export class ProjectPublication implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly logger = new Logger(ProjectPublication.name)

  private timer?: ReturnType<typeof setTimeout>

  private stopped = false

  private active?: Promise<void>

  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM<PostgreSqlDriver>,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async enqueue(id: string) {
    await this.orm.em
      .fork({ keepTransactionContext: true })
      .execute('insert into project_publication_outbox (project_id) values (?)', [id])
  }

  async deliver(id?: string) {
    return this.orm.em.fork().transactional(async (em) => {
      const pending: Array<{ project_id: string }> = await em.execute(
        id === undefined
          ? 'select project_id from project_publication_outbox where available_at <= now() order by available_at,project_id limit 1 for update skip locked'
          : 'select project_id from project_publication_outbox where project_id = ? for update skip locked',
        id === undefined ? [] : [id]
      )
      const row = pending.at(0)
      if (!row) return false
      try {
        await this.publisher.publish(new ProjectPublished(row.project_id))
      } catch {
        await em.execute(
          "update project_publication_outbox set available_at = now() + interval '30 seconds' where project_id = ?",
          [row.project_id]
        )
        this.logger.warn('Search notification pending; will retry')
        return true
      }
      await em.execute('delete from project_publication_outbox where project_id = ?', [
        row.project_id,
      ])
      return true
    })
  }

  onApplicationBootstrap() {
    this.schedule()
  }

  async onModuleDestroy() {
    this.stopped = true
    clearTimeout(this.timer)
    await this.active
  }

  private async drain(remaining: number): Promise<void> {
    if (!this.stopped && remaining > 0 && (await this.deliver())) await this.drain(remaining - 1)
  }

  private schedule() {
    if (this.stopped) return
    this.timer = setTimeout(() => {
      this.active = this.drain(batchSize)
        .catch(() => {
          this.logger.warn('Could not drain pending search notifications')
        })
        .finally(() => {
          this.schedule()
        })
    }, interval)
    this.timer.unref()
  }
}

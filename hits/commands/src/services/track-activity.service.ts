import type { PostgreSqlDriver } from '@mikro-orm/postgresql'

import { MikroORM }              from '@mikro-orm/core'
import { Inject }                from '@nestjs/common'
import { Injectable }            from '@nestjs/common'
import { Logger }                from '@nestjs/common'

import { Activity }              from '@hits/persistence'

@Injectable()
export class TrackActivityService {
  private readonly logger = new Logger(TrackActivityService.name)

  constructor(@Inject(MikroORM) private readonly orm: MikroORM<PostgreSqlDriver>) {}

  async track(id: string) {
    try {
      const manager = this.orm.em.fork()
      await manager.execute(
        `insert into activity (id, last) values (?, now() at time zone 'UTC')
         on conflict (id) do update set last = excluded.last
         where activity.last <= excluded.last - interval '1 minute'`,
        [id]
      )
      const { last } = await manager.findOneOrFail(Activity, id)
      return { id, last: last.getTime() }
    } catch {
      this.logger.error('Could not record activity')
      return null
    }
  }
}

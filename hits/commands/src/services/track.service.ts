import type { PostgreSqlDriver } from '@mikro-orm/postgresql'

import { MikroORM }              from '@mikro-orm/core'
import { Inject }                from '@nestjs/common'
import { Injectable }            from '@nestjs/common'
import { Logger }                from '@nestjs/common'

@Injectable()
export class TrackService {
  private readonly logger = new Logger(TrackService.name)

  constructor(@Inject(MikroORM) private readonly orm: MikroORM<PostgreSqlDriver>) {}

  async view(subject: string, resource: string): Promise<void> {
    try {
      await this.orm.em.fork().execute(
        `with recorded as (
          insert into "view" (subject, resource) values (?, ?)
          on conflict (subject, resource) do nothing returning resource
        )
        insert into counter (id, value) select resource, 1 from recorded
        on conflict (id) do update set value = counter.value + 1, "updatedAt" = now()`,
        [subject, resource]
      )
    } catch {
      this.logger.error('Could not record a resource view')
    }
  }
}

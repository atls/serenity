import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'
import { Logger }     from '@nestjs/common'

import { Activity }   from '@hits/persistence'

@Injectable()
export class TrackActivityService {
  private readonly logger = new Logger(TrackActivityService.name)

  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async track(id: string) {
    try {
      const row = await this.orm.em.fork().upsert(Activity, { id, last: new Date() })
      return { id: row.id, last: row.last.getTime() }
    } catch {
      this.logger.error('Could not record activity')
      return null
    }
  }
}

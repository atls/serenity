import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'

import { Activity }   from '@hits/persistence'

@Injectable()
export class ActivityService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async findAll(filters?: { id?: Array<string> }) {
    const ids = filters?.id
    const rows = await this.orm.em.fork().find(Activity, ids?.length ? { id: { $in: ids } } : {})
    return {
      rows: rows.map(({ id, last }) => ({ id, last: last.getTime() })),
      pageInfo: { hasNext: false },
    }
  }
}

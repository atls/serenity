import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'

import { Customer }   from '@collaboration/persistence'

@Injectable()
export class CustomerQueriesService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async findAll(filters?: { id?: Array<string> }) {
    const records = await this.orm.em
      .fork()
      .find(Customer, { ...(filters?.id?.length ? { id: { $in: filters.id } } : {}) }, {})
    const rows = records
    return { rows, pageInfo: { hasNext: false } }
  }
}

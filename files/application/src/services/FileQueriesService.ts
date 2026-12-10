import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'

import { File }       from '@files/persistence'

@Injectable()
export class FileQueriesService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async findAll(filters?: { id?: Array<string> }) {
    const ids = filters?.id
    const rows = await this.orm.em.fork().find(File, ids?.length ? { id: { $in: ids } } : {})
    return { rows, pageInfo: { hasNext: false } }
  }
}

import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'

import { ProjectId }  from '@collaboration/persistence'

@Injectable()
export class ProjectIdService {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async generate(): Promise<string> {
    const row = new ProjectId()
    await this.orm.em.fork().persist(row).flush()
    return row.build()
  }
}

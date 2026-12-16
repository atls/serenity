import { MikroORM }          from '@mikro-orm/core'
import { Inject }            from '@nestjs/common'
import { Injectable }        from '@nestjs/common'

import { File as Confirmed } from '@files/domain'
import { imageTypes }        from '@files/domain'

import { File }              from '../entities/index.js'
import { Upload }            from '../entities/index.js'

@Injectable()
export class FileRepository {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async find(ids: Array<string>) {
    const rows = await this.orm.em.fork().find(File, { id: { $in: ids } })
    return rows.map((row) => new Confirmed(row, row.version))
  }

  async countImages(ownerId: string, ids: Array<string>) {
    const em = this.orm.em.fork()
    const owned = await em.count(Upload, { ownerId, id: { $in: ids } })
    if (owned !== ids.length) return 0
    return em.count(File, { id: { $in: ids }, type: { $in: [...imageTypes] } })
  }

  async save(file: Confirmed): Promise<void> {
    await this.orm.em.fork().upsert(File, { ...file }, { onConflictAction: 'ignore' })
  }
}

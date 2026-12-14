import { extname }     from 'node:path'

import { MikroORM }    from '@mikro-orm/core'
import { Inject }      from '@nestjs/common'
import { Injectable }  from '@nestjs/common'

import { File }        from '@files/persistence'

import { FileStorage } from './file-storage.js'

@Injectable()
export class FileQueriesService {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(FileStorage) private readonly storage: FileStorage
  ) {}

  async findAll(filters?: { id?: Array<string> }) {
    const ids = filters?.id
    const files = await this.orm.em.fork().find(File, ids?.length ? { id: { $in: ids } } : {})
    const rows = await Promise.all(
      files.map(async (file) => ({
        ...file,
        url: await this.storage.readUrl(`${file.id}${extname(file.name)}`, file.url),
      }))
    )
    return { rows, pageInfo: { hasNext: false } }
  }
}

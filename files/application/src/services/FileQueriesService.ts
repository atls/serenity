import { extname }     from 'node:path'

import { MikroORM }    from '@mikro-orm/core'
import { Inject }      from '@nestjs/common'
import { Injectable }  from '@nestjs/common'
import { isUUID }      from 'class-validator'

import { File }        from '@files/persistence'
import { Upload }      from '@files/persistence'

import { FileStorage } from './file-storage.js'

@Injectable()
export class FileQueriesService {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(FileStorage) private readonly storage: FileStorage
  ) {}

  async ownsImages(ownerId: string, ids: Array<string>) {
    if (!isUUID(ownerId, '4') || !ids.length || ids.some((id) => !isUUID(id, '4'))) return false
    const keys = [...new Set(ids)]
    const em = this.orm.em.fork()
    const owned = await em.count(Upload, { ownerId, id: { $in: keys } })
    if (owned !== keys.length) return false
    return (
      (await em.count(File, {
        id: { $in: keys },
        type: { $in: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'] },
      })) === keys.length
    )
  }

  async findAll(filters?: { id?: Array<string> }) {
    const ids = filters?.id
    if (!ids?.length) return { rows: [], pageInfo: { hasNext: false } }
    const files = await this.orm.em.fork().find(File, { id: { $in: ids } })
    const rows = await Promise.all(
      files.map(async (file) => ({
        ...file,
        url: await this.storage.readUrl(`${file.id}${extname(file.name)}`, file.url),
      }))
    )
    return { rows, pageInfo: { hasNext: false } }
  }
}

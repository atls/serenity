import { MikroORM }            from '@mikro-orm/core'
import { Inject }              from '@nestjs/common'
import { Injectable }          from '@nestjs/common'

import { Upload as Pending }   from '@files/domain'

import { Upload }              from '../entities/index.js'
import { UploadNotFoundError } from './errors/upload-not-found.js'

@Injectable()
export class UploadRepository {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async getById(id: string) {
    const row = await this.orm.em.fork().findOne(Upload, { id })
    if (!row) throw new UploadNotFoundError(id)
    return new Pending(row)
  }

  async save(upload: Pending): Promise<void> {
    await this.orm.em.fork().insert(Object.assign(new Upload(), upload))
  }
}

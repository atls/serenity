import { extname }                from 'node:path'
import { format }                 from 'node:path'

import { Inject }                 from '@nestjs/common'
import { Injectable }             from '@nestjs/common'

import { Upload }                 from '@files/domain'
import { FileEntityRepository }   from '@files/persistence'
import { UploadEntityRepository } from '@files/persistence'

import { ConfirmUploadCommand }   from '../commands/index.js'
import { CreateUploadCommand }    from '../commands/index.js'
import { FileStorage }            from './file-storage.js'

const objectKey = (id: string, name: string) => format({ name: id, ext: extname(name) })

@Injectable()
export class UploadService {
  constructor(
    @Inject(UploadEntityRepository) private readonly uploadRepository: UploadEntityRepository,
    @Inject(FileEntityRepository) private readonly fileRepository: FileEntityRepository,
    @Inject(FileStorage) private readonly storage: FileStorage
  ) {}

  async create(command: CreateUploadCommand) {
    const key = objectKey(command.id, command.name)
    const { url, fields = [] } = await this.storage.createUpload(key, command.type)

    const upload = Upload.create(
      command.id,
      command.ownerId,
      command.type,
      command.name,
      this.storage.objectUrl(key),
      fields
    )

    await this.uploadRepository.save(upload)

    return { id: upload.id, url, fields }
  }

  async confirm(command: ConfirmUploadCommand) {
    const upload = await this.uploadRepository.getById(command.id)
    if (!upload.ownerId || upload.ownerId !== command.ownerId) return null
    const key = objectKey(upload.id, upload.name)
    await this.storage.confirmUpload(key, upload.type)
    const file = upload.confirm()
    file.url = this.storage.objectUrl(key)

    await this.fileRepository.save(file)
    file.url = await this.storage.readUrl(key, file.url)
    return file
  }
}

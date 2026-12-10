import { extname }                from 'node:path'
import { format }                 from 'node:path'

import { SignedUrlSigner }        from '@atls/nestjs-signed-url'
import { Inject }                 from '@nestjs/common'
import { Injectable }             from '@nestjs/common'

import { Upload }                 from '@files/domain'
import { FileEntityRepository }   from '@files/persistence'
import { UploadEntityRepository } from '@files/persistence'

import { ConfirmUploadCommand }   from '../commands/index.js'
import { CreateUploadCommand }    from '../commands/index.js'

@Injectable()
export class UploadService {
  constructor(
    @Inject(UploadEntityRepository) private readonly uploadRepository: UploadEntityRepository,
    @Inject(FileEntityRepository) private readonly fileRepository: FileEntityRepository,
    @Inject(SignedUrlSigner) private readonly signedUrlSigner: SignedUrlSigner
  ) {}

  async create(command: CreateUploadCommand): Promise<any> {
    const filename = format({
      name: command.id,
      ext: extname(command.name),
    })

    const bucket = process.env.GCS_BUCKET
    if (!bucket) throw new Error('GCS_BUCKET is required to sign uploads')
    const { url, fields = [] } = await this.signedUrlSigner.generateWriteUrl(bucket, filename, {
      contentType: command.type,
    })

    const upload = Upload.create(command.id, command.type, command.name, url, fields)

    await this.uploadRepository.save(upload)

    return upload
  }

  async confirm(command: ConfirmUploadCommand): Promise<any> {
    const upload = await this.uploadRepository.getById(command.id)

    const file = upload.confirm()

    await this.uploadRepository.save(upload)
    await this.fileRepository.save(file)

    return file
  }
}

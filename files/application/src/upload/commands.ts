import type { Files }          from '../ports/files.js'
import type { Storage }        from '../ports/storage.js'
import type { PendingUploads } from '../ports/uploads.js'

import { Upload }              from '@files/domain'

import { objectKey }           from '../objects.js'
import { readable }            from '../objects.js'
import { unsigned }            from '../objects.js'

export class Uploads {
  constructor(
    private readonly pending: PendingUploads,
    private readonly files: Files,
    private readonly storage: Storage
  ) {}

  async create(input: Pick<Upload, 'id' | 'name' | 'type'> & { ownerId: string }) {
    const { id, ownerId, type, name } = input
    const { url } = await this.storage.signedUpload(objectKey(input), {
      contentType: type,
      expiresIn: '15m',
    })
    await this.pending.save(new Upload({ id, ownerId, type, name, url: unsigned(url) }))
    return { id, url, fields: [] }
  }

  async confirm({ id, ownerId }: { id: string; ownerId: string }) {
    const upload = await this.pending.getById(id)
    if (!upload.ownedBy(ownerId)) return null
    const metadata = await this.storage.stat(objectKey(upload), {
      signal: AbortSignal.timeout(10_000),
    })
    const file = upload.confirm(ownerId, metadata.contentType)
    if (!file) return null
    await this.files.save(file)
    return readable(this.storage, file)
  }
}

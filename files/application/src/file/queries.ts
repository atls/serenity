import type { Files }   from '../ports/files.js'
import type { Storage } from '../ports/storage.js'

import { isUUID }       from 'class-validator'

import { readable }     from '../objects.js'

export class ReadFiles {
  constructor(
    private readonly files: Files,
    private readonly storage: Storage
  ) {}

  async ownsImages(ownerId: string, ids: Array<string>) {
    if (!isUUID(ownerId, '4') || !ids.length || ids.some((id) => !isUUID(id, '4'))) return false
    const keys = [...new Set(ids)]
    return (await this.files.countImages(ownerId, keys)) === keys.length
  }

  async findAll(filters?: { id?: Array<string> }) {
    const ids = filters?.id
    const files = ids?.length ? await this.files.find(ids) : []
    const rows = await Promise.all(files.map(async (file) => readable(this.storage, file)))
    return { rows, pageInfo: { hasNext: false } }
  }
}

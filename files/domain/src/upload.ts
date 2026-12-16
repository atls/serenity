import type { FileDetails }         from './file.js'

import { ContentTypeMismatchError } from './errors/content-type-mismatch.js'
import { File }                     from './file.js'

export interface UploadField {
  key: string
  value: string
}

export class Upload {
  readonly id: string

  readonly name: string

  readonly type: string

  readonly url: string

  readonly ownerId: string | null

  readonly fields: Array<UploadField>

  readonly version: number

  constructor(
    details: FileDetails & { ownerId: string | null; fields?: Array<UploadField>; version?: number }
  ) {
    this.id = details.id
    this.name = details.name
    this.type = details.type
    this.url = details.url
    this.ownerId = details.ownerId
    this.fields = details.fields?.map((field) => ({ ...field })) ?? []
    this.version = details.version ?? 1
  }

  ownedBy(id: string) {
    return Boolean(id) && this.ownerId === id
  }

  confirm(owner: string, contentType: string) {
    if (!this.ownedBy(owner)) return null
    if (this.type !== contentType) throw new ContentTypeMismatchError()
    return new File(this)
  }
}

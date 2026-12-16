import type { AggregateRootProperties } from './AggregateRoot.js'

import { UploadCreated }                from '../events/index.js'
import { AggregateRoot }                from './AggregateRoot.js'
import { File }                         from './File.js'

export interface UploadField {
  key: string
  value: string
}

export interface UploadProperties extends AggregateRootProperties {
  ownerId: string | null

  type: string

  name: string

  url: string

  fields: Array<UploadField>
}

export class Upload extends AggregateRoot implements UploadProperties {
  ownerId: string | null

  type: string

  name: string

  url: string

  fields: Array<UploadField>

  static create(
    id: string,
    ownerId: string,
    type: string,
    name: string,
    url: string,
    fields: Array<UploadField>
  ): Upload {
    const upload = new Upload(id)

    upload.when(new UploadCreated(id, ownerId, type, name, url, fields))

    return upload
  }

  confirm() {
    const url = new URL(this.url)
    url.search = ''
    const file = File.create(this.id, this.type, this.name, url.href)

    return file
  }

  protected whenUploadCreated(event: UploadCreated): void {
    this.ownerId = event.ownerId
    this.type = event.type
    this.name = event.name
    this.url = event.url
    this.fields = event.fields
  }
}

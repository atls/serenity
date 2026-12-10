import type { AggregateRootProperties } from './AggregateRoot.js'

import { format }                       from 'node:url'
import { parse }                        from 'node:url'

import { UploadCreated }                from '../events/index.js'
import { AggregateRoot }                from './AggregateRoot.js'
import { File }                         from './File.js'

export interface UploadField {
  key: string
  value: string
}

export interface UploadProperties extends AggregateRootProperties {
  type: string

  name: string

  url: string

  fields: Array<UploadField>
}

export class Upload extends AggregateRoot implements UploadProperties {
  type: string

  name: string

  url: string

  fields: Array<UploadField>

  static create(
    id: string,
    type: string,
    name: string,
    url: string,
    fields: Array<UploadField>
  ): Upload {
    const upload = new Upload(id)

    upload.when(new UploadCreated(id, type, name, url, fields))

    return upload
  }

  confirm() {
    const url = format({
      ...parse(this.url),
      search: null,
    })

    const file = File.create(this.id, this.type, this.name, url)

    return file
  }

  protected whenUploadCreated(event: UploadCreated): void {
    this.type = event.type
    this.name = event.name
    this.url = event.url
    this.fields = event.fields
  }
}

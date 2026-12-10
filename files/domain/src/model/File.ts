import type { AggregateRootProperties } from './AggregateRoot.js'

import { FileCreated }                  from '../events/index.js'
import { AggregateRoot }                from './AggregateRoot.js'

export interface FileProperties extends AggregateRootProperties {
  type: string

  name: string

  url: string
}

export class File extends AggregateRoot implements FileProperties {
  type: string

  name: string

  url: string

  static create(id: string, type: string, name: string, url: string): File {
    const file = new File(id)

    file.when(new FileCreated(id, type, name, url))

    return file
  }

  protected whenFileCreated(event: FileCreated): void {
    this.type = event.type
    this.name = event.name
    this.url = event.url
  }
}

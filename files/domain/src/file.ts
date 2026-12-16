export interface FileDetails {
  id: string
  name: string
  type: string
  url: string
}
export class File {
  readonly id: string

  readonly name: string

  readonly type: string

  readonly url: string

  constructor(
    details: FileDetails,
    readonly version = 1
  ) {
    this.id = details.id
    this.name = details.name
    this.type = details.type
    this.url = details.url
  }
}

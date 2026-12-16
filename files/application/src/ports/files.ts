import type { File } from '@files/domain'

export interface Files {
  save: (file: File) => Promise<void>
  find: (ids: Array<string>) => Promise<Array<File>>
  countImages: (ownerId: string, ids: Array<string>) => Promise<number>
}

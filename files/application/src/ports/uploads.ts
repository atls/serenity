import type { Upload } from '@files/domain'

export interface PendingUploads {
  getById: (id: string) => Promise<Upload>
  save: (upload: Upload) => Promise<void>
}

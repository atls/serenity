export class UploadNotFoundError extends Error {
  constructor(id: string) {
    super(`Upload with id ${id} was not found`)
    this.name = 'UploadNotFoundError'
  }
}

export class ContentTypeMismatchError extends Error {
  constructor() {
    super('Uploaded object content type does not match')
    this.name = 'ContentTypeMismatchError'
  }
}

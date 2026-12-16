export class InvalidCursorError extends Error {
  constructor() {
    super('Invalid Kratos identity page token')
    this.name = 'InvalidCursorError'
  }
}

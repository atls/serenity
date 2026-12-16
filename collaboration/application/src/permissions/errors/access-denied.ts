export class AccessDeniedError extends Error {
  constructor() {
    super('Permission denied')
    this.name = 'AccessDeniedError'
  }
}

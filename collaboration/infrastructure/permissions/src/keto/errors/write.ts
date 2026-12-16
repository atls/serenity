export class KetoWriteError extends Error {
  constructor() {
    super('Cannot write Keto relations')
    this.name = 'KetoWriteError'
  }
}

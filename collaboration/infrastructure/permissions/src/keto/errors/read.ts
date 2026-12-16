export class KetoReadError extends Error {
  constructor() {
    super('Cannot read the complete set of Keto relations')
    this.name = 'KetoReadError'
  }
}

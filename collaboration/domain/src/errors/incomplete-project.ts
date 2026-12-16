export class IncompleteProjectError extends Error {
  constructor() {
    super('Complete project details before publishing')
    this.name = 'IncompleteProjectError'
  }
}

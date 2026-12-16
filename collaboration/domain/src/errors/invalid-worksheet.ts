export class InvalidWorksheetError extends Error {
  constructor() {
    super('Invalid worksheet')
    this.name = 'InvalidWorksheetError'
  }
}

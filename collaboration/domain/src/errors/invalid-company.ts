export class InvalidCompanyError extends Error {
  constructor() {
    super('Enter company name and team size')
    this.name = 'InvalidCompanyError'
  }
}

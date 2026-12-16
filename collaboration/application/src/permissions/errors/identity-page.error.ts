export class IdentityPageError extends Error {
  constructor() {
    super('Incomplete or inconsistent Identity page')
    this.name = 'IdentityPageError'
  }
}

export class UnconfirmedRelationsError extends Error {
  constructor() {
    super('Keto did not confirm the requested relations')
    this.name = 'UnconfirmedRelationsError'
  }
}

export class PortfolioNotFoundError extends Error {
  constructor(id: string) {
    super(`Portfolio with id ${id} was not found`)
    this.name = 'PortfolioNotFoundError'
  }
}

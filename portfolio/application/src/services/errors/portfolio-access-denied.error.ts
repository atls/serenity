export class PortfolioAccessDeniedError extends Error {
  constructor() {
    super('Permission denied')
    this.name = 'PortfolioAccessDeniedError'
  }
}

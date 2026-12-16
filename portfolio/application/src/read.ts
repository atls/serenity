import type { Entries } from './ports/portfolio.js'
import type { Filters } from './ports/portfolio.js'

export class ReadPortfolio {
  constructor(private readonly entries: Entries) {}

  async findAll(filters?: Filters) {
    return { rows: await this.entries.find(filters), pageInfo: { hasNext: false } }
  }
}

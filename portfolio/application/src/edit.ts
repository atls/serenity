import type { Entry }                 from '@portfolio/domain'

import type { Images }                from './ports/images.js'
import type { Entries }               from './ports/portfolio.js'

import { PortfolioAccessDeniedError } from '@portfolio/domain'
import { Portfolio }                  from '@portfolio/domain'

export class EditPortfolio {
  constructor(
    private readonly entries: Entries,
    private readonly images: Images
  ) {}

  async create(input: Entry) {
    const entry = Portfolio.create(input)
    await this.checkImages(entry)
    await this.entries.insert(entry)
    return entry
  }

  async update(input: Entry) {
    const current = await this.entries.getById(input.id)
    const entry = current.edit(input)
    await this.checkImages(entry)
    await this.entries.update(entry)
    return entry
  }

  private async checkImages({ userId, images }: Entry) {
    if (images.length && !(await this.images.owns(userId, images)))
      throw new PortfolioAccessDeniedError()
  }
}

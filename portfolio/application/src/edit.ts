import type { Entry }                 from '@portfolio/domain'

import type { Images }                from './ports/images.js'
import type { Entries }               from './ports/portfolio.js'
import type { Roles }                 from './ports/roles.js'

import { PortfolioAccessDeniedError } from '@portfolio/domain'
import { Portfolio }                  from '@portfolio/domain'

export class EditPortfolio {
  constructor(
    private readonly entries: Entries,
    private readonly images: Images,
    private readonly roles: Roles
  ) {}

  async create(input: Entry) {
    await this.requireSpecialist(input.userId)
    const entry = Portfolio.create(input)
    await this.checkImages(entry)
    await this.entries.insert(entry)
    return entry
  }

  async update(input: Entry) {
    await this.requireSpecialist(input.userId)
    const current = await this.entries.getById(input.id)
    const entry = current.edit(input)
    await this.checkImages(entry)
    await this.entries.update(entry)
    return entry
  }

  private async requireSpecialist(id: string) {
    if (!(await this.roles.isSpecialist(id))) throw new PortfolioAccessDeniedError()
  }

  private async checkImages({ userId, images }: Entry) {
    if (images.length && !(await this.images.owns(userId, images)))
      throw new PortfolioAccessDeniedError()
  }
}

import type { AggregateRootProperties } from './AggregateRoot.js'

import { PortfolioCreated }             from '../events/index.js'
import { PortfolioUpdated }             from '../events/index.js'
import { AggregateRoot }                from './AggregateRoot.js'

export interface PortfolioProperties extends AggregateRootProperties {
  userId: string
  name: string
  images: Array<string>
}

export class Portfolio extends AggregateRoot implements PortfolioProperties {
  userId: string

  name: string

  images: Array<string>

  static async create(
    id: string,
    userId: string,
    name: string,
    images: Array<string>
  ): Promise<Portfolio> {
    const portfolio = new Portfolio(id)

    portfolio.when(new PortfolioCreated(id, userId, name, images))

    return portfolio
  }

  update(name: string, images: Array<string>) {
    this.when(new PortfolioUpdated(this.id, this.userId, name, images))
  }

  protected whenPortfolioCreated(event: PortfolioCreated): void {
    this.userId = event.userId
    this.name = event.name
    this.images = event.images
  }

  protected whenPortfolioUpdated(event: PortfolioUpdated): void {
    this.name = event.name
    this.images = event.images
  }
}

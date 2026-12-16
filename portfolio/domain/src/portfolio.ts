import { PortfolioAccessDeniedError } from './errors/access-denied.js'

export interface Entry {
  id: string
  userId: string
  name: string
  images: Array<string>
}

export class Portfolio {
  readonly id: string

  readonly userId: string

  readonly name: string

  readonly images: Array<string>

  private constructor(
    input: Entry,
    readonly version: number
  ) {
    this.id = input.id
    this.userId = input.userId
    this.name = input.name
    this.images = [...input.images]
  }

  static create(input: Entry) {
    if (!input.userId) throw new PortfolioAccessDeniedError()
    return new Portfolio(input, 1)
  }

  static restore(input: Entry & { version: number }) {
    return new Portfolio(input, input.version)
  }

  edit(input: Entry) {
    if (!input.userId || this.userId !== input.userId || this.id !== input.id)
      throw new PortfolioAccessDeniedError()
    return new Portfolio(input, this.version + 1)
  }
}

export class UnknownCategoryError extends Error {
  constructor() {
    super('Unknown project category')
    this.name = 'UnknownCategoryError'
  }
}

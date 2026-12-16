export class IncompleteDocumentError extends Error {
  constructor() {
    super('Search document source data is incomplete')
  }
}

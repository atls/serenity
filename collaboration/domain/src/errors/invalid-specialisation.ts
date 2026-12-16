export class InvalidSpecialisationError extends Error {
  constructor(readonly field: 'additionalSpecialisation' | 'mainSpecialisation') {
    super('Choose valid categories')
    this.name = 'InvalidSpecialisationError'
  }
}

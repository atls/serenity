export class PersonalInformation {
  readonly firstName: string

  readonly lastName: string

  constructor(firstName: string, lastName: string) {
    this.firstName = firstName.trim()
    this.lastName = lastName.trim()
  }
}

import type { Phone } from './Phone.js'

export class ContactInformation {
  phone: Phone

  constructor(phone: Phone) {
    this.phone = phone
  }
}

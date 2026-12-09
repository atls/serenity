import { randomUUID } from 'node:crypto'

export class Email {
  address: string

  verified: boolean = false

  verificationToken: string | null

  constructor(address: string) {
    this.address = address
  }

  generateVerificationToken() {
    this.verificationToken = randomUUID()
  }

  verify() {
    this.verificationToken = null
    this.verified = true
  }
}

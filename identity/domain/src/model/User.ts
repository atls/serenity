import type { Address }                 from './Address.js'

import { EmailVerificationComplete }    from '../events/index.js'
import { EmailVerificationRequested }   from '../events/index.js'
import { ProfileCreated }               from '../events/index.js'
import { ResetPasswordComplete }        from '../events/index.js'
import { ResetPasswordRequested }       from '../events/index.js'
import { UserRegistered }               from '../events/index.js'
import { AggregateRoot }                from './AggregateRoot.js'
/* eslint-disable @typescript-eslint/no-empty-function */
import type { AggregateRootProperties } from './AggregateRoot.js'
import type { ContactInformation }      from './ContactInformation.js'
import type { Credentials }             from './Credentials.js'
import type { Email }                   from './Email.js'
import type { PersonalInformation }     from './PersonalInformation.js'
import type { Photo }                   from './Photo.js'
import type { Profile }                 from './Profile.js'

export interface UserProperties extends AggregateRootProperties {
  email: Email
  credentials: Credentials
}

export class User extends AggregateRoot implements UserProperties {
  email: Email

  credentials: Credentials

  profile?: Profile

  static async register(id: string, email: Email, credentials: Credentials): Promise<User> {
    const user = new User(id)

    await credentials.encryptPassword()

    const userRegistered = new UserRegistered(id, email, credentials)

    user.when(userRegistered)

    return user
  }

  requestEmailVerification() {
    this.email.generateVerificationToken()

    this.when(new EmailVerificationRequested(this.id, this.email))
  }

  completeEmailVerification() {
    this.email.verify()

    this.when(new EmailVerificationComplete(this.id, this.email))
  }

  requestResetPassword() {
    const token = this.credentials.generateResetToken()

    this.when(new ResetPasswordRequested(this.id, this.email, token))
  }

  async completeResetPassword(password: string) {
    await this.credentials.changePassword(password)
    this.credentials.clearResetToken()

    this.when(new ResetPasswordComplete(this.id, this.email))
  }

  public async verifyPassword(password: string) {
    return this.credentials.verifyPassword(password)
  }

  public createProfile(profile: Profile) {
    if (!this.profile) {
      this.when(new ProfileCreated(this.id, profile))
    }
  }

  public changeProfilePhoto(photo: Photo) {
    this.requireProfile().changePhoto(photo)
  }

  public changeProfilePersonalInformation(personalInformation: PersonalInformation) {
    this.requireProfile().changePersonalInformation(personalInformation)
  }

  public changeProfileContactInformation(contactInformation: ContactInformation) {
    this.requireProfile().changeContactInformation(contactInformation)
  }

  public changeAddress(address: Address) {
    this.requireProfile().changeAddress(address)
  }

  public changeWebsite(website: string) {
    this.requireProfile().changeWebsite(website)
  }

  protected whenUserRegistered(event: UserRegistered): void {
    this.email = event.email
    this.credentials = event.credentials
  }

  protected whenEmailVerificationRequested(event: EmailVerificationRequested): void {}

  protected whenEmailVerificationComplete(event: EmailVerificationComplete): void {}

  protected whenResetPasswordRequested(event: ResetPasswordRequested): void {}

  protected whenResetPasswordComplete(event: ResetPasswordComplete): void {}

  protected whenProfileCreated(event: ProfileCreated): void {
    this.profile = event.profile
  }

  private requireProfile(): Profile {
    if (!this.profile) throw new Error('User profile has not been created')
    return this.profile
  }
}

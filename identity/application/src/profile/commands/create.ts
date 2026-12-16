import type { Profiles } from '../../ports/profiles.js'

import { Profile }       from '@identity/domain/profile'

export class CreateProfile {
  constructor(private readonly profiles: Profiles) {}

  async execute({ id, ...input }: Parameters<typeof Profile.create>[1] & { id: string }) {
    if (!id) return { errors: { id: 'Session required' } }
    const { account, save } = await this.profiles.load(id)
    const decision = Profile.create(account.profile, input)
    if (decision.errors) return { errors: decision.errors }
    return { result: decision.unchanged ? account : await save(decision.changes) }
  }
}

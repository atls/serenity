import type { Edit }     from '@identity/domain/profile'

import type { Profiles } from '../../ports/profiles.js'

import { Profile }       from '@identity/domain/profile'

export class UpdateProfile {
  constructor(private readonly profiles: Profiles) {}

  async execute({ id, ...input }: Edit & { id: string }) {
    if (!id) return { errors: { id: 'Session required' } }
    if (input.photoId != null) return { errors: { photoId: 'A verified upload is required' } }
    const { account, save } = await this.profiles.load(id)
    const decision = Profile.update(account.profile, input)
    if (decision.errors) return { errors: decision.errors }
    const updated = await save(decision.changes)
    return { result: updated.profile }
  }
}

import type { Edit }     from '@identity/domain/profile'

import type { Images }   from '../../ports/images.js'
import type { Profiles } from '../../ports/profiles.js'

import { Profile }       from '@identity/domain/profile'

export class UpdateProfile {
  constructor(
    private readonly profiles: Profiles,
    private readonly images: Images
  ) {}

  async execute({ id, ...input }: Edit & { id: string }) {
    if (!id) return { errors: { id: 'Session required' } }
    if (input.photoId != null && (!input.photoId || !(await this.images.owns(id, [input.photoId]))))
      return { errors: { photoId: 'A verified upload is required' } }
    const { account, save } = await this.profiles.load(id)
    const decision = Profile.update(account.profile, input)
    if (decision.errors) return { errors: decision.errors }
    const updated = await save(decision.changes)
    return { result: updated.profile }
  }
}

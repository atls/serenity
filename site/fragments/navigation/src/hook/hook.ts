import type { MeQuery } from '@serenity/api/serenity/public'

import { useUser }      from '@atls/react-user'

export const useProfile = (viewer: MeQuery['me']) => {
  const user: unknown = useUser()
  const signedIn = typeof user === 'string' && user.length > 0
  const me = signedIn && viewer?.id === user ? viewer : null
  const profile = me?.profile
  const member = profile ? me.member : undefined
  return {
    signedIn,
    name:
      member?.interaction?.formOfWork === 'company' && member.interaction.name
        ? member.interaction.name
        : profile?.personalInformation.firstName,
    type: profile?.type,
    photo: profile?.photo,
  }
}

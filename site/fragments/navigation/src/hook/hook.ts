import { useQuery }   from '@apollo/client/react'
import { useUser }    from '@atls/react-user'

import { MeDocument } from '@serenity/api/serenity/public'

export interface NavigationProfile {
  type?: string
  name?: string
  photo?: { url: string } | null
  account?: { type: string } | null
}

export const useProfile = (): NavigationProfile => {
  const user: unknown = useUser()
  const signedIn = typeof user === 'string' && user.length > 0
  const { data } = useQuery(MeDocument, { skip: !signedIn })
  const me = signedIn ? data?.me : null
  if (!me?.profile) return {}
  return {
    name:
      me.member?.interaction?.formOfWork === 'company' && me.member.interaction.name
        ? me.member.interaction.name
        : me.profile.personalInformation.firstName,
    account: me.member?.account,
    type: me.profile.type,
    photo: me.profile.photo,
  }
}

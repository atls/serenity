import { useQuery }   from '@apollo/client/react'

import { MeDocument } from '@serenity/api/serenity/public'

export interface NavigationProfile {
  type?: string
  name?: string
  photo?: { url: string } | null
  account?: { type: string } | null
}

export const useProfile = (): NavigationProfile => {
  const { data } = useQuery(MeDocument)
  const me = data?.me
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

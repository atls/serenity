import { useQuery }   from '@apollo/client/react'
import { useUser }    from '@atls/react-user'

import { MeDocument } from '@serenity/api/serenity/public'

export const useProfile = () => {
  const user: unknown = useUser()
  const signedIn = typeof user === 'string' && user.length > 0
  const { data } = useQuery(MeDocument, { skip: !signedIn })
  const me = signedIn ? data?.me : null
  const profile = me?.profile
  const member = profile ? me.member : undefined
  return {
    signedIn,
    name:
      member?.interaction?.formOfWork === 'company' && member.interaction.name
        ? member.interaction.name
        : profile?.personalInformation.firstName,
    account: member?.account,
    type: profile?.type,
    photo: profile?.photo,
  }
}

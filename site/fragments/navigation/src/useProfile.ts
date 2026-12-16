import type { TypedDocumentNode } from '@apollo/client'

import type { NavigationProfile } from './navigation.interfaces.js'

import { useQuery }               from '@apollo/client/react'
import { gql }                    from 'graphql-tag'

export const query: TypedDocumentNode<ProfileQuery> = gql`
  query Me {
    me {
      profile {
        type
        photo {
          url
        }
        personalInformation {
          firstName
        }
      }
      member {
        interaction {
          formOfWork
          name
        }
        account {
          type
        }
      }
    }
  }
`

interface ProfileQuery {
  me: {
    profile?: {
      type: string
      personalInformation: { firstName: string }
      photo?: NavigationProfile['photo']
    }
    member?: {
      interaction: { formOfWork: string; name: string }
      account?: NavigationProfile['account']
    }
  } | null
}

export const useProfile = (): NavigationProfile => {
  const { data } = useQuery(query)
  const me = data?.me
  if (!me?.profile) return {}
  return {
    name:
      me.member?.interaction.formOfWork === 'company'
        ? me.member.interaction.name
        : me.profile.personalInformation.firstName,
    account: me.member?.account,
    type: me.profile.type,
    photo: me.profile.photo,
  }
}

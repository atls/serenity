import type { TypedDocumentNode } from '@apollo/client'
import type { ComponentProps }    from 'react'
import type SpecialistsDetail     from '@site/specialists-detail-fragment'

import { useQuery }               from '@apollo/client/react'
import { gql }                    from 'graphql-tag'

export const query: TypedDocumentNode<{
  specialists?: { rows: Array<ComponentProps<typeof SpecialistsDetail>> }
}> = gql`
  query Specialists($filters: SpecialistsFilter) {
    specialists(filters: $filters) {
      rows {
        id
        reviewCount
        completedProjects
        specialisation {
          main {
            id
            name
          }
          additional {
            id
            name
          }
        }
        description
        interaction {
          numberOfEmployees
          formOfWork
          name
        }
        profile {
          photo {
            url
          }
          personalInformation {
            firstName
            lastName
          }
          contactInformation {
            phone {
              number
            }
          }
          address {
            formatted
          }
          website
        }
        portfolio {
          name
          images {
            id
            url
          }
        }
        rating
        reviews {
          id
          rating
          comment
          customer {
            personalInformation {
              firstName
              lastName
            }
            photo {
              url
            }
          }
        }
      }
    }
  }
`

export const useData = (id: string | null) => {
  const { data } = useQuery(query, {
    variables: {
      filters: {
        id,
      },
    },
  })

  return data?.specialists?.rows[0] || {}
}

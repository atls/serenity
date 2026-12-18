import type { TypedDocumentNode } from '@apollo/client'
import type { ComponentProps }    from 'react'
import type ProjectCustomer       from '@site/project-customer-fragment'
import type ProjectsDetail        from '@site/projects-detail-fragment'

import { gql }                    from 'graphql-tag'

export const queryProjects: TypedDocumentNode<{
  projects?: { rows: Array<Project & { id: string }> }
}> = gql`
  query Projects($filters: ProjectsFilter) {
    projects(filters: $filters) {
      rows {
        id
        name
        status
        category {
          name
        }
        description
        address {
          formatted
        }
        beginningOfWork
        photos {
          id
          url
        }
        publicationDate
        budget
        worksheet
        legalEntitiesOnly
        views
        replyCount
        owner {
          member {
            openProjects
            completedProjects
          }
          activity {
            last
          }
          profile {
            personalInformation {
              firstName
              lastName
            }
            photo {
              url
            }
            address {
              formatted
            }
          }
        }
      }
    }
  }
`

export type Project = ComponentProps<typeof ProjectsDetail> & {
  owner?: ComponentProps<typeof ProjectCustomer>
}

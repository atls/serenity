import type { TypedDocumentNode } from '@apollo/client'
import type { ComponentProps }    from 'react'
import type ProjectCustomer       from '@site/project-customer-fragment'
import type ProjectReply          from '@site/project-reply-fragment'
import type ProjectsDetail        from '@site/projects-detail-fragment'

import { useQuery }               from '@apollo/client/react'
import { gql }                    from 'graphql-tag'

export const queryProjects: TypedDocumentNode<{ projects?: { rows: Array<Project> } }> = gql`
  query Projects($filters: ProjectsFilter) {
    projects(filters: $filters) {
      rows {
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

export const queryReplies: TypedDocumentNode<{ me?: ReplyDetails | null }> = gql`
  query ProjectReplies($projectId: ID) {
    me {
      profile {
        type
        photo {
          url
        }
      }
      replies(projectId: $projectId) {
        id
        status
        discussion {
          id
          messages {
            id
            content
            author {
              photo {
                url
              }
              personalInformation {
                firstName
                lastName
              }
            }
            member {
              id
              rating
              interaction {
                formOfWork
                name
              }
              specialisation {
                main {
                  name
                }
                additional {
                  name
                }
              }
            }
          }
        }
      }
    }
  }
`

type Project = ComponentProps<typeof ProjectsDetail> & {
  owner?: ComponentProps<typeof ProjectCustomer>
}

type ReplyDetails = Pick<ComponentProps<typeof ProjectReply>, 'profile' | 'replies'>

export const useDataProjects = (id: string | null) => {
  const { data } = useQuery(queryProjects, {
    variables: {
      filters: {
        id,
      },
    },
  })

  return data?.projects?.rows[0] || {}
}

export const useDataReplies = (id: string | null, enabled: boolean) => {
  const { data } = useQuery(queryReplies, {
    skip: !enabled,
    variables: {
      projectId: id,
    },
  })

  return enabled ? (data?.me ?? {}) : {}
}

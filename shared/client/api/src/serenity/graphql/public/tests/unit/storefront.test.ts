import assert                      from 'node:assert/strict'
import { it }                      from 'node:test'

import { MeDocument }              from '../../generated/sdk.js'
import { ProjectRepliesDocument }  from '../../generated/sdk.js'
import { ChatDiscussionsDocument } from '../../generated/sdk.js'
import { createClient }            from '../../client.js'

it('retains the navigation profile and project replies when chat loads for the same viewer', () => {
  const { cache } = createClient({ apolloUrl: '/graphql' })
  const viewer = { __typename: 'User', id: 'customer' }
  const profile = { __typename: 'Profile', type: 'customer', photo: null }
  const user = {
    ...viewer,
    profile: {
      ...profile,
      personalInformation: { __typename: 'PersonalInformation', firstName: 'Test' },
    },
    member: null,
  }
  const variables = { projectId: 'P000001' }
  cache.writeQuery({ query: MeDocument, data: { me: user } })
  cache.writeQuery({
    query: ProjectRepliesDocument,
    variables,
    data: { me: { ...viewer, profile, replies: [] } },
  })
  cache.writeQuery({ query: ChatDiscussionsDocument, data: { me: { ...viewer, discussions: [] } } })
  assert.equal(
    cache.readQuery({ query: MeDocument })?.me?.profile?.personalInformation.firstName,
    'Test'
  )
  assert.deepEqual(cache.readQuery({ query: ProjectRepliesDocument, variables })?.me?.replies, [])
  cache.writeQuery({ query: MeDocument, data: { me: { ...user, id: 'other' } } })
  assert.equal(cache.readQuery({ query: ProjectRepliesDocument, variables }), null)
})

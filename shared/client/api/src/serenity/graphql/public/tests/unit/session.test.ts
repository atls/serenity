import assert                      from 'node:assert/strict'
import { it }                      from 'node:test'

import { ChatDiscussionsDocument } from '../../generated/sdk.js'
import { MeDocument }              from '../../generated/sdk.js'
import { ProjectRepliesDocument }  from '../../generated/sdk.js'
import { createClient }            from '../../client.js'

it('keeps the active profile through chat and reply updates without mixing users', (t) => {
  const client = createClient({ apolloUrl: '/graphql' })
  t.after(() => {
    client.stop()
  })
  const { cache } = client
  const user = { __typename: 'User', id: 'alice' }
  const profile = { __typename: 'Profile', type: 'customer', photo: null }
  const personalInformation = { __typename: 'PersonalInformation', firstName: 'Alice' }
  const me = { ...user, profile: { ...profile, personalInformation }, member: null }
  const readName = () =>
    cache.readQuery({ query: MeDocument })?.me?.profile?.personalInformation.firstName
  cache.writeQuery({ query: MeDocument, data: { me } })
  assert.equal(readName(), 'Alice')
  cache.writeQuery({
    query: ChatDiscussionsDocument,
    data: { me: { ...user, discussions: [] } },
  })
  assert.equal(readName(), 'Alice')
  cache.writeQuery({
    query: ProjectRepliesDocument,
    variables: { projectId: 'project' },
    data: { me: { ...user, profile, replies: [] } },
  })
  assert.equal(readName(), 'Alice')
  assert.deepEqual(cache.readQuery({ query: ChatDiscussionsDocument })?.me?.discussions, [])
  cache.writeQuery({
    query: ChatDiscussionsDocument,
    data: { me: { ...user, id: 'bob', discussions: [] } },
  })
  assert.equal(readName(), undefined)
  cache.writeQuery({ query: MeDocument, data: { me: null } })
  assert.equal(cache.readQuery({ query: ChatDiscussionsDocument })?.me, null)
})

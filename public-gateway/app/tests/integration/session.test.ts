import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { startGateway } from './containers/gateway.js'

it('uses only a verified session for personal GraphQL operations', async (t) => {
  const { endpoint, request, reads, writes, activities } = await startGateway(t)
  const update =
    'mutation { edit: updateProfile(input: {firstName: "A", lastName: "B"}) { __typename } }'
  const projects = '{ projects { rows { id isOwner replies { id } } } }'
  await t.test('guests can read the catalog without impersonating a user', async () => {
    await Promise.all(
      [undefined, 'session=expired', 'session=inactive'].map(async (cookie) => {
        assert.deepEqual(await request('{ me { id } categories { rows { id } } }', cookie), {
          data: { me: null, categories: { rows: [{ id: 'design' }] } },
        })
      })
    )
    assert.deepEqual(reads, [])
    assert.deepEqual(activities, [])
  })
  await t.test(
    'rejects unavailable session checks without treating them as anonymous',
    async () => {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { cookie: 'session=offline', 'content-type': 'application/json' },
        body: JSON.stringify({ query: update }),
      })
      assert.equal(response.status, 503)
      assert.deepEqual(writes, [])
      assert.deepEqual(activities, [])
    }
  )
  await t.test('personal writes require authentication before reaching the service', async () => {
    const response = await request(update, 'session=expired')
    assert.equal(response.errors?.[0]?.extensions.code, 'UNAUTHENTICATED')
    assert.deepEqual(writes, [])
  })
  await t.test('project replies are not public', async () => {
    assert.deepEqual(await request(projects), {
      data: { projects: { rows: [{ id: 'project', isOwner: false, replies: [] }] } },
    })
  })
  await t.test(
    'session identity wins over the request header for reads, writes and activity',
    async () => {
      assert.deepEqual(await request('{ me { id profile { type } } }', 'session=valid'), {
        data: { me: { id: 'alice', profile: { type: 'customer' } } },
      })
      assert.deepEqual(await request(update, 'session=valid'), {
        data: { edit: { __typename: 'UpdateProfileResponse' } },
      })
      assert.deepEqual(await request(projects, 'session=valid'), {
        data: {
          projects: { rows: [{ id: 'project', isOwner: true, replies: [{ id: 'reply' }] }] },
        },
      })
      assert.deepEqual(reads, ['alice'])
      assert.deepEqual(writes, ['alice'])
      assert.deepEqual(activities, ['alice', 'alice', 'alice'])
    }
  )
  await t.test('keeps an authenticated account without a profile or assigned role', async () => {
    assert.deepEqual(
      await request('{ me { id email { address verified } profile { type } } }', 'session=new'),
      {
        data: {
          me: {
            id: 'new',
            email: { address: 'test@example.invalid', verified: true },
            profile: null,
          },
        },
      }
    )
  })
  await t.test(
    'does not expose the private fields of a profile through a public card',
    async () => {
      const response = await request(
        '{ specialists { rows { id profile { type website address { formatted } contactInformation { phone { number } } } } } }'
      )
      assert.deepEqual(response, {
        data: {
          specialists: {
            rows: [
              {
                id: 'bob',
                profile: {
                  type: 'customer',
                  website: 'https://example.test',
                  address: null,
                  contactInformation: null,
                },
              },
            ],
          },
        },
      })
    }
  )
  await t.test('chat participants can see the recipient but not read their account', async () => {
    const session = 'session=valid'
    assert.deepEqual(
      await request(
        '{ me { email { address } discussions { recipient { id profile { address { formatted } } } } } }',
        session
      ),
      {
        data: {
          me: {
            email: { address: 'test@example.invalid' },
            discussions: [{ recipient: { id: 'bob', profile: { address: null } } }],
          },
        },
      }
    )
    const fields = ['email { address }', 'discussions { id }', 'replies { id }', 'projects { id }']
    await Promise.all(
      fields.map(async (field) => {
        const response = await request(`{ me { discussions { recipient { ${field} } } } }`, session)
        assert.deepEqual(response.data, { me: null })
        assert.equal(response.errors?.[0]?.extensions.code, 'FORBIDDEN')
      })
    )
  })
  await t.test(
    'a different signed-in account does not inherit replies from the previous owner',
    async () => {
      assert.deepEqual(await request(projects, 'session=other'), {
        data: { projects: { rows: [{ id: 'project', isOwner: false, replies: [] }] } },
      })
      assert.deepEqual(await request('{ me { id } }', 'session=other'), {
        data: { me: { id: 'bob' } },
      })
    }
  )
  await t.test('preserves both orders when one profile is unavailable', async () => {
    assert.deepEqual(
      await request(
        '{ projects(filters:{id:["project","orphan"]}) {rows {id owner {profile {type}}}}}'
      ),
      {
        data: {
          projects: {
            rows: [
              { id: 'project', owner: { profile: { type: 'customer' } } },
              { id: 'orphan', owner: { profile: null } },
            ],
          },
        },
      }
    )
  })
  await t.test('keeps specialists and reviews when individual profiles are missing', async () => {
    const result = await request(
      '{ specialists(filters:{id:["bob","missing"]}) {rows {id profile {type} reviews {comment customer {type}}}}}'
    )
    assert.deepEqual(result, {
      data: {
        specialists: {
          rows: [
            {
              id: 'bob',
              profile: { type: 'customer' },
              reviews: [{ comment: 'Great', customer: null }],
            },
            { id: 'missing', profile: null, reviews: [] },
          ],
        },
      },
    })
  })
  await t.test(
    'marks messages relative to the verified viewer without loading profiles',
    async () => {
      const query = '{ me { discussions { messages { isMine } } } }'
      const [alice, bob] = await Promise.all([
        request(query, 'session=valid'),
        request(query, 'session=other'),
      ])
      assert.deepEqual(alice, {
        data: { me: { discussions: [{ messages: [{ isMine: true }, { isMine: false }] }] } },
      })
      assert.deepEqual(bob, {
        data: { me: { discussions: [{ messages: [{ isMine: false }, { isMine: true }] }] } },
      })
    }
  )
  await t.test('keeps the order and message when its author no longer has a profile', async () => {
    const result = await request(
      '{ projects {rows {id replies {discussion {messages {content author {type}}}}}} }',
      'session=valid'
    )
    assert.deepEqual(result, {
      data: {
        projects: {
          rows: [
            {
              id: 'project',
              replies: [{ discussion: { messages: [{ content: 'Offer', author: null }] } }],
            },
          ],
        },
      },
    })
  })
})

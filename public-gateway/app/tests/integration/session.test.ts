import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { startGateway } from './containers/gateway.js'

it('uses only a verified session for personal GraphQL operations', async (t) => {
  const { request, reads, writes, activities, participants } = await startGateway(t)
  const update =
    'mutation { edit: updateProfile(input: {firstName: "A", lastName: "B"}) { __typename } }'
  const projects = '{ projects { rows { id replies { id } } } }'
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
  await t.test('personal writes require authentication before reaching the service', async () => {
    const response = await request(update, 'session=expired')
    assert.equal(response.errors?.[0]?.extensions.code, 'UNAUTHENTICATED')
    assert.deepEqual(writes, [])
  })
  await t.test(
    'serializes numeric publication and activity times on project pages and in search',
    async () => {
      const fields = 'publicationDate owner {activity {last}}'
      const rows = [
        {
          publicationDate: '2023-11-14T22:13:20.000Z',
          owner: { activity: { last: '2023-11-14T22:13:21.000Z' } },
        },
      ]
      const response = await request(
        `{projects{rows{${fields}}} search{projects(query:""){rows{${fields}}}}}`
      )
      assert.deepEqual(response, { data: { projects: { rows }, search: { projects: { rows } } } })
    }
  )
  await t.test('project replies are not public', async () => {
    assert.deepEqual(await request(projects), {
      data: { projects: { rows: [{ id: 'project', replies: [] }] } },
    })
  })
  await t.test(
    'a member can change just one field but cannot specify an owner or role',
    async () => {
      for (const input of ['id: "bob"', 'type: "specialist"']) {
        // eslint-disable-next-line no-await-in-loop -- Keep each validation failure separate from the following writes.
        const response = await request(
          `mutation {updateProfile(input: {firstName: "A", lastName: "B", ${input}}) { __typename }}`,
          'session=valid'
        )
        assert.equal(response.errors?.[0]?.extensions.code, 'GRAPHQL_VALIDATION_FAILED')
      }
      assert.deepEqual(writes, [])
      assert.deepEqual(
        await request(
          'mutation {updateProfile(input:{firstName:"A"}) { __typename }}',
          'session=valid'
        ),
        { data: { updateProfile: { __typename: 'UpdateProfileResponse' } } }
      )
      assert.deepEqual(writes, ['alice'])
    }
  )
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
        data: { projects: { rows: [{ id: 'project', replies: [{ id: 'reply' }] }] } },
      })
      assert.deepEqual(reads, ['alice'])
      assert.deepEqual(writes, ['alice', 'alice'])
      assert.deepEqual(activities, ['alice'])
      assert.deepEqual(participants, [['alice']])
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
    assert.deepEqual(participants.at(-1), ['alice'])
    await Promise.all(
      fields.map(async (field) => {
        const response = await request(`{ me { discussions { recipient { ${field} } } } }`, session)
        assert.deepEqual(response.data, { me: null })
        assert.equal(response.errors?.[0]?.extensions.code, 'FORBIDDEN')
      })
    )
  })
  await t.test(
    'upload ownership follows the verified session and not the supplied header',
    async () => {
      const create =
        'mutation {createUpload(input:{name:"avatar.png",type:"image/png"}){result{id}}}'
      const confirm = 'mutation {confirmUpload(input:{id:"alice"}){result{id}}}'
      assert.equal((await request(create)).errors?.[0]?.extensions.code, 'UNAUTHENTICATED')
      assert.deepEqual((await request(create, 'session=valid')).data, {
        createUpload: { result: { id: 'alice' } },
      })
      assert.equal(
        (await request(confirm, 'session=other')).errors?.[0]?.extensions.code,
        'FORBIDDEN'
      )
      assert.deepEqual((await request(confirm, 'session=valid')).data, {
        confirmUpload: { result: { id: 'alice' } },
      })
    }
  )
  await t.test(
    'returns a permission error when a customer saves professional details',
    async () => {
      const query =
        'mutation {updateSpecialist(input:{formOfWork:"person",mainSpecialisation:["design"],additionalSpecialisation:[]}){result{id}}}'
      assert.equal(
        (await request(query, 'session=valid')).errors?.[0]?.extensions.code,
        'FORBIDDEN'
      )
    }
  )
  await t.test('reports a malformed project worksheet as a client error', async () => {
    const query =
      'mutation {createProject(input:{name:"Test",categoryId:"design",budget:10,address:"Street",legalEntitiesOnly:false,photos:[],beginningOfWork:"soon",worksheet:"null"}){result{id}}}'
    assert.equal(
      (await request(query, 'session=valid')).errors?.[0]?.extensions.code,
      'BAD_REQUEST'
    )
  })
  await t.test('publishes with the verified customer only and reports invalid drafts', async () => {
    const operation =
      'mutation {publishProject(input:{projectId:"order"}){result{id status} errors{projectId}}}'
    assert.equal((await request(operation)).errors?.[0]?.extensions.code, 'UNAUTHENTICATED')
    assert.equal(
      (await request(operation, 'session=other')).errors?.[0]?.extensions.code,
      'FORBIDDEN'
    )
    assert.deepEqual((await request(operation, 'session=valid')).data, {
      publishProject: { result: { id: 'order', status: 'published' }, errors: null },
    })
    assert.deepEqual(
      (await request(operation.replace('"order"', '"draft"'), 'session=valid')).data,
      { publishProject: { result: null, errors: { projectId: 'Incomplete' } } }
    )
    assert.equal(
      (await request(operation.replace('"order"', '"invalid"'), 'session=valid')).errors?.[0]
        ?.extensions.code,
      'BAD_REQUEST'
    )
  })
  await t.test('maps portfolio ownership denials without exposing a server error', async () => {
    const create =
      'mutation {createPortfolio(input:{name:"Test",images:["foreign"]}) { __typename }}'
    const editWork =
      'mutation {updatePortfolio(input:{id:"foreign",name:"Test",images:[]}) { __typename }}'
    assert.equal((await request(create, 'session=valid')).errors?.[0]?.extensions.code, 'FORBIDDEN')
    assert.equal(
      (await request(editWork, 'session=valid')).errors?.[0]?.extensions.code,
      'FORBIDDEN'
    )
  })
  await t.test(
    'a different signed-in account does not inherit replies from the previous owner',
    async () => {
      assert.deepEqual(await request(projects, 'session=other'), {
        data: { projects: { rows: [{ id: 'project', replies: [] }] } },
      })
      assert.deepEqual(await request('{ me { id } }', 'session=other'), {
        data: { me: { id: 'bob' } },
      })
    }
  )
  await t.test(
    'limits profiles to public fields for direct, search and project reads without changing the owner profile',
    async () => {
      const fields =
        'personalInformation {firstName lastName} address { formatted } contactInformation { phone { number } } website'
      const selection = `id profile { ${fields} } portfolio {id name images { id url }} specialisation { main { id name } }`
      const query = `{ specialists {rows{${selection}}} search { specialists(query:""){rows{${selection}}} } projects { rows {owner {profile {${fields}}}} } }`
      const profile = {
        personalInformation: { firstName: 'Demo', lastName: 'Viewer' },
        address: null,
        contactInformation: null,
        website: null,
      }
      const specialists = {
        rows: [
          {
            id: 'bob',
            profile,
            portfolio: [
              {
                id: 'one',
                name: 'Kitchen',
                images: [{ id: 'photo', url: 'https://example.test/work' }],
              },
            ],
            specialisation: { main: [{ id: 'design', name: 'Design' }] },
          },
        ],
      }
      const expected = {
        data: {
          specialists,
          search: { specialists },
          projects: { rows: [{ owner: { profile } }] },
        },
      }
      assert.deepEqual(await request(query), expected)
      assert.deepEqual(await request(query, 'session=valid'), expected)
      assert.deepEqual(await request(`{ me {profile {${fields}}}}`, 'session=valid'), {
        data: {
          me: {
            profile: {
              ...profile,
              address: { formatted: 'private' },
              contactInformation: { phone: { number: 'private' } },
              website: 'https://example.test',
            },
          },
        },
      })
    }
  )
  await t.test(
    'limits the cabinet list and its draft to the current session on every request',
    async () => {
      const query =
        '{ me { id projects { id name status budget publicationDate replies { id } } } }'
      assert.deepEqual(await request(query), { data: { me: null } })
      assert.deepEqual(await request(query, 'session=valid'), {
        data: {
          me: {
            id: 'alice',
            projects: [
              {
                id: 'own',
                name: 'Private draft',
                status: 'draft',
                budget: 10,
                publicationDate: null,
                replies: [],
              },
            ],
          },
        },
      })
      assert.deepEqual(await request(query, 'session=other'), {
        data: { me: { id: 'bob', projects: [] } },
      })
    }
  )
})

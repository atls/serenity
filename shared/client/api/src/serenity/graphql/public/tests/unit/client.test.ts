import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { gql }          from '@apollo/client'

import { createClient } from '../../client.js'

const checkCredentials = async (
  uri: string,
  credentials: RequestCredentials | undefined,
  expected: RequestCredentials
) => {
  const requests: Array<RequestCredentials | undefined> = []
  const previous = globalThis.fetch
  globalThis.fetch = async (_url, init) => {
    requests.push(init?.credentials)
    return Response.json({ data: { me: { id: 'fixture' } } })
  }
  const client = createClient({ apolloUrl: uri, credentials })
  try {
    await client.query({
      query: gql`
        query Me {
          me {
            id
          }
        }
      `,
    })
    assert.deepEqual(requests, [expected])
  } finally {
    globalThis.fetch = previous
    client.stop()
  }
}

it('includes the browser session on production requests to a separate gateway origin', async () => {
  await checkCredentials('https://gateway.serenity.example.test/graphql', 'include', 'include')
})

it('sends credentials to the local Compose gateway but not unrelated development hosts', async () => {
  await checkCredentials('http://localhost:4000/', 'include', 'include')
  await checkCredentials('http://unrelated.example.test/', undefined, 'same-origin')
})

import assert                      from 'node:assert/strict'
import { it }                      from 'node:test'

import { ApolloClient }            from '@apollo/client'
import { InMemoryCache }           from '@apollo/client'
import { gql }                     from '@apollo/client'

import { createGatewayLink }       from '../../gateway-link.js'
import { resolveServerGatewayUrl } from '../../gateway-link.js'

it('uses the internal gateway listener for relative public routes during SSR', () => {
  assert.equal(resolveServerGatewayUrl('/graphql'), 'http://public-gateway:3000/')
  assert.equal(resolveServerGatewayUrl('/api/graphql'), 'http://public-gateway:3000/')
  assert.equal(
    resolveServerGatewayUrl('//unrelated.example.test/graphql'),
    'http://public-gateway:3000/'
  )
  assert.equal(
    resolveServerGatewayUrl('/graphql', 'http://gateway:3000/graphql'),
    'http://gateway:3000/graphql'
  )
  assert.equal(
    resolveServerGatewayUrl('https://gateway.serenity.example.test/graphql'),
    'https://gateway.serenity.example.test/graphql'
  )
})

it('includes the browser session on production requests to a separate gateway origin', async () => {
  const requests: Array<RequestCredentials | undefined> = []
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: createGatewayLink(
      {
        uri: 'https://gateway.serenity.example.test/graphql',
        fetch: async (_url, init) => {
          requests.push(init?.credentials)
          return Response.json({ data: { me: { id: 'fixture' } } })
        },
      },
      'production'
    ),
  })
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
    assert.deepEqual(requests, ['include'])
  } finally {
    client.stop()
  }
})

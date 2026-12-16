import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { ApolloClient }  from '@apollo/client'
import { HttpLink }      from '@apollo/client'
import { InMemoryCache } from '@apollo/client'

import { works }         from '../../works.js'

it('separates empty portfolios from failed or cross-session reads', async () => {
  let offline = true
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
      fetch: async () =>
        offline
          ? Response.json({ errors: [{ message: 'Offline' }] })
          : Response.json({ data: { me: { id: 'customer', portfolio: [] } } }),
    }),
  })
  try {
    assert.equal(await works(client, 'customer'), null)
    offline = false
    assert.deepEqual(await works(client, 'customer'), [])
    assert.equal(await works(client, 'other'), null)
  } finally {
    client.stop()
  }
})

import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { ApolloClient }  from '@apollo/client'
import { HttpLink }      from '@apollo/client'
import { InMemoryCache } from '@apollo/client'

import { ownedDraft }    from '../../owned-draft.js'

it('only returns a draft with the requested ID for the current customer', async () => {
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
      fetch: async () =>
        Response.json({
          data: {
            me: {
              id: 'alice',
              projects: [
                { id: 'A', status: 'draft' },
                { id: 'B', status: 'published' },
              ],
            },
          },
        }),
    }),
  })
  try {
    assert.equal((await ownedDraft(client, 'alice', 'A'))?.id, 'A')
    assert.equal(await ownedDraft(client, 'bob', 'A'), undefined)
    assert.equal(await ownedDraft(client, 'alice', 'B'), undefined)
    assert.equal(await ownedDraft(client, 'alice', 'C'), undefined)
  } finally {
    client.stop()
  }
})

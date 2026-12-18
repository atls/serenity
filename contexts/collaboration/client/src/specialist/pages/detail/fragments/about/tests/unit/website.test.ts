import assert      from 'node:assert/strict'
import { it }      from 'node:test'

import { website } from '../../website.js'
it('only links to absolute HTTP sites without credentials', () => {
  assert.equal(website('https://example.test/work'), 'https://example.test/work')
  for (const value of [
    null,
    '',
    '/work',
    'data:text/plain,not-a-website',
    'https://user@example.test/',
  ])
    assert.equal(website(value), null)
})

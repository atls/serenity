import assert          from 'node:assert/strict'
import { access }      from 'node:fs/promises'
import { it }          from 'node:test'

import { manifest }    from '../../manifest.js'
import { customers }   from '../../roster.js'
import { specialists } from '../../roster.js'

it('exports the same public identities and local files for a pilot and a full run', async () => {
  const sample = await manifest(['--pilot'])
  const all = await manifest([])
  assert.equal(all.length, 60)
  assert.deepEqual(sample, all.slice(0, 3))
  assert.deepEqual(
    sample.map((person) => person.role),
    ['customer', 'specialist', 'specialist']
  )
  assert.ok(sample[1].portrait)
  assert.equal(sample[2].portrait, null)
  assert.deepEqual(all, await manifest([]))
  for (const person of all) {
    assert.equal(person.portrait, person.portrait === null ? null : `portraits/${person.key}.webp`)
    if (person.role === 'specialist') assert.equal(person.cover, `works/${person.key}.webp`)
  }
  await Promise.all(
    all.flatMap((person) =>
      [person.portrait, person.role === 'specialist' ? person.cover : null].flatMap((file) =>
        file ? [access(new URL(`../../${file}`, import.meta.url))] : []))
  )
  await assert.rejects(manifest(['--unknown']))
  await assert.rejects(manifest(['--pilot', '--pilot']))
})

it('preserves the pilot and file bindings when the catalog is reordered', async () => {
  const sample = await manifest(['--pilot'])
  const original = await manifest([])
  customers.reverse()
  specialists.reverse()
  try {
    assert.deepEqual(await manifest(['--pilot']), sample)
    const byKey = (entries: typeof original) =>
      new Map(entries.map((person) => [person.key, person]))
    const reordered = await manifest([])
    assert.equal(reordered.length, original.length)
    assert.deepEqual(byKey(reordered), byKey(original))
  } finally {
    customers.reverse()
    specialists.reverse()
  }
})

import assert          from 'node:assert/strict'
import { createHash }  from 'node:crypto'
import { readdir }     from 'node:fs/promises'
import { readFile }    from 'node:fs/promises'
import { it }          from 'node:test'

import { customers }   from '../../roster.js'
import { specialists } from '../../roster.js'

it('matches a distinct WebP cover to every service provider and keeps optional portraits for both roles', async () => {
  const accounts = [...customers, ...specialists]
  const images = new Set<string>()
  const check = async (folder: 'portraits' | 'works') => {
    const root = new URL(`../../${folder}/`, import.meta.url)
    const keys = new Set((await readdir(root)).map((file) => file.replace(/\.webp$/u, '')))
    await Promise.all(
      [...keys].map(async (key) => {
        assert.ok(accounts.some((person) => person.key === key))
        const file = await readFile(new URL(`${key}.webp`, root))
        assert.equal(file.toString('ascii', 0, 4), 'RIFF')
        assert.equal(file.toString('ascii', 8, 12), 'WEBP')
        const digest = createHash('sha256').update(file).digest('hex')
        assert.ok(!images.has(digest))
        images.add(digest)
      })
    )
    return keys
  }
  const covers = await check('works')
  assert.deepEqual(covers, new Set(specialists.map((person) => person.key)))
  const photos = await check('portraits')
  for (const group of [customers, specialists]) {
    assert.ok(group.some((person) => photos.has(person.key)))
    assert.ok(group.some((person) => !photos.has(person.key)))
  }
})

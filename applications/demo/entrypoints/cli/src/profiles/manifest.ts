import { readdir }     from 'node:fs/promises'

import { customers }   from './roster.js'
import { specialists } from './roster.js'
import { pilot }       from './roster.js'

export const usage = 'Usage: yarn demo:profiles [--pilot]'

export const manifest = async (args: ReadonlyArray<string>) => {
  if (args.length > 1 || (args.length === 1 && args[0] !== '--pilot')) throw new TypeError(usage)
  const initial = new Set(pilot.map((person) => person.key))
  const people = args.length
    ? pilot
    : [...pilot, ...[...specialists, ...customers].filter((person) => !initial.has(person.key))]
  const [photos, works] = await Promise.all(
    ['portraits', 'works'].map(
      async (folder) => new Set(await readdir(new URL(`./${folder}/`, import.meta.url)))
    )
  )
  return people.map((person) => {
    const file = `${person.key}.webp`
    const portrait = photos.has(file) ? `portraits/${file}` : null
    if (person.role === 'customer') return { ...person, portrait }
    if (!works.has(file)) throw new Error('Missing portfolio cover')
    return { ...person, portrait, cover: `works/${file}` }
  })
}

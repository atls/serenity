import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { assignVars } from '@vanilla-extract/css'

import { fontFaces }  from '../../faces.css.js'
import { typography } from '../../roles.js'
import { axes }       from '../../variables.js'
import { defaults }   from '../../variables.js'

it('builds text roles from independently configurable axes', () => {
  const values: Record<string, string> = assignVars(axes, defaults)
  assert.deepEqual(typography.heading.lg, {
    fontFamily: axes.family.primary,
    fontSize: axes.size.massive,
    fontWeight: axes.weight.semiBold,
    lineHeight: axes.height.heading,
    letterSpacing: axes.tracking.normal,
  })
  assert.equal(values[axes.family.primary], 'Inter, sans-serif')
  assert.equal(values[axes.size.massive], '32px')
  assert.equal(values[axes.height.heading], '40px')
  assert.equal(values[axes.size.small], '14px')
  assert.equal(typography.label.md.fontWeight, axes.weight.medium)
  assert.equal(typography.body.md.fontSize, axes.size.regular)
  assert.equal(typography.heading.md.lineHeight, axes.height.title)
  assert.equal(typography.heading.md.fontSize, axes.size.huge)
})

it('loads a real Inter face for every configured weight', () => {
  assert.deepEqual(
    fontFaces.map((face) => face.weight).sort((a, b) => a - b),
    Object.values(defaults.weight)
      .map(Number)
      .sort((a, b) => a - b)
  )
  assert.equal(typography.display.lg.fontWeight, axes.weight.bold)
  assert.equal(defaults.weight.bold, '700')
})

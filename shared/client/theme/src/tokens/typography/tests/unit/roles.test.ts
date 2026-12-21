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

it('uses the Serenity text styles for controls independently of page headings', () => {
  const vars: Record<string, string> = assignVars(axes, defaults)
  const { action, field, link, search } = typography.control
  for (const [style, size, weight, height] of [
    [action, '15px', '600', '20px'],
    [field, '13px', '500', '16px'],
    [link, '13px', '600', '16px'],
    [search, '15px', '500', '16px'],
  ] as const) {
    assert.equal(style.fontFamily, axes.family.primary)
    assert.ok(typeof style.fontSize === 'string')
    assert.ok(typeof style.fontWeight === 'string')
    assert.ok(typeof style.lineHeight === 'string')
    assert.equal(vars[style.fontSize], size)
    assert.equal(vars[style.fontWeight], weight)
    assert.equal(vars[style.lineHeight], height)
  }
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

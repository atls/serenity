import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { typography } from '../../roles.js'

it('keeps the Serenity font stack and metrics for headings, copy and labels', () => {
  assert.deepEqual(typography.heading.lg, {
    fontFamily: 'Inter, sans-serif',
    fontSize: '32px',
    fontWeight: 600,
    lineHeight: '40px',
    letterSpacing: '0px',
  })
  assert.equal(typography.heading.md.fontSize, '24px')
  assert.equal(typography.heading.md.lineHeight, '32px')
  assert.equal(typography.body.md.fontSize, '15px')
  assert.equal(typography.body.md.lineHeight, '22px')
  assert.equal(typography.display.md.fontSize, '32px')
  assert.equal(typography.display.sm.fontSize, '26px')
  assert.equal(typography.body.sm.fontSize, '14px')
  assert.equal(typography.label.lg.fontSize, '14px')
  assert.equal(typography.label.lg.fontWeight, 500)
  assert.equal(typography.label.md.fontSize, '13px')
  assert.equal(typography.label.md.fontWeight, 500)
})

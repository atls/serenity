import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { assignVars } from '@vanilla-extract/css'

import { ice }        from '../../config.js'
import { depth }      from '../../config.js'
import { color }      from '../../variables.js'

it('assigns both Serenity modes to the same 50 semantic variables', () => {
  const light: Record<string, string> = assignVars(color, ice)
  const dark: Record<string, string> = assignVars(color, depth)
  assert.deepEqual(Object.keys(light).sort(), Object.keys(dark).sort())
  assert.equal(Object.keys(light).length, 50)
  for (const name of Object.keys(light)) {
    assert.match(name, /^var\(--serenity-color-(surface|text|border)-[a-z-]+\)$/u)
    assert.match(light[name], /^#[a-f0-9]{6}$/u)
    assert.match(dark[name], /^#[a-f0-9]{6}$/u)
  }
  assert.equal(color.surface.page, 'var(--serenity-color-surface-page)')
  assert.equal(color.text.title, 'var(--serenity-color-text-title)')
  assert.equal(light[color.surface.page], '#f8faff')
  assert.equal(dark[color.surface.page], '#0a172d')
  assert.notEqual(dark[color.surface.field], dark[color.surface.navigation])
})

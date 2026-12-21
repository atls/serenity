import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { appearance } from '../../appearance.js'
import { control }    from '../../appearance.js'
import { underlined } from '../../appearance.js'

it('keeps link actions undecorated without suppressing feedback on text links', () => {
  for (const state of ['hover', 'focused', 'pressed'] as const) {
    assert.equal(control.text[state].textDecorationLine, 'none')
    assert.equal(control.text[state].color, 'currentColor')
    assert.equal(appearance.text[state].textDecorationLine, 'underline')
  }
})

it('keeps recovery links underlined before user interaction', () => {
  assert.equal(underlined.text.default.textDecorationLine, 'underline')
  assert.equal(underlined.text.hover.textDecorationLine, 'underline')
  assert.equal(appearance.text.default.textDecorationLine, 'none')
})

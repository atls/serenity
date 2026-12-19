import assert    from 'node:assert/strict'
import { it }    from 'node:test'

import { media } from '../../media.js'

it('uses inclusive compact layouts and keeps desktop as the default', () => {
  assert.equal(media.navigation, '(max-width: 1000px)')
  assert.equal(media.compact, '(max-width: 390px)')
  assert.equal(media.mobile, '(max-width: 640px)')
  assert.equal(media.narrow, '(max-width: 760px)')
})

it('shares browser preference queries between CSS and matchMedia', () => {
  assert.equal(media.dark, '(prefers-color-scheme: dark)')
  assert.equal(media.reducedMotion, '(prefers-reduced-motion: reduce)')
  assert.equal(media.motion, '(prefers-reduced-motion: no-preference)')
})

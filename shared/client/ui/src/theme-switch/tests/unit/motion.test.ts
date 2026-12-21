import 'global-jsdom/register'
import type { TestContext } from 'node:test'

import assert               from 'node:assert/strict'
import { it }               from 'node:test'

import { motion }           from '@serenity/theme/tokens'

import { transition }       from '../../motion.js'
function mediaQuery(t: TestContext) {
  const reduced = new EventTarget()
  const descriptor = Object.getOwnPropertyDescriptor(window, 'matchMedia')
  Object.defineProperty(window, 'matchMedia', { configurable: true, value: () => reduced })
  t.after(() => {
    if (descriptor) Object.defineProperty(window, 'matchMedia', descriptor)
    else Reflect.deleteProperty(window, 'matchMedia')
  })
  return reduced
}

it('applies the theme immediately without View Transitions', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  mediaQuery(t)
  const apply = t.mock.fn()
  const complete = t.mock.fn()
  const stop = transition('dark', true, apply, complete)
  assert.equal(apply.mock.callCount(), 1)
  assert.equal(document.documentElement.dataset.orbit, 'dark')
  t.mock.timers.tick(motion.orbit.duration)
  stop()
  assert.equal(apply.mock.callCount(), 1)
  assert.equal(complete.mock.callCount(), 1)
  assert.equal(document.documentElement.dataset.orbit, undefined)
})

it('captures the target at the trigger and completes only once when motion is interrupted', async (t) => {
  const reduced = mediaQuery(t)
  const done = Promise.withResolvers<undefined>()
  const skipTransition = t.mock.fn(() => {
    done.resolve(undefined)
  })
  const start = t.mock.fn((commit: () => void) => {
    assert.equal(document.documentElement.dataset.orbit, 'light')
    commit()
    return { ready: Promise.resolve(), finished: done.promise, skipTransition }
  })
  Object.defineProperty(document, 'startViewTransition', { configurable: true, value: start })
  t.after(() => {
    Reflect.deleteProperty(document, 'startViewTransition')
  })
  const apply = t.mock.fn()
  const complete = t.mock.fn()
  transition('light', true, apply, complete)
  assert.equal(start.mock.callCount(), 1)
  assert.equal(apply.mock.callCount(), 1)
  assert.equal(complete.mock.callCount(), 0)
  reduced.dispatchEvent(new Event('change'))
  await done.promise
  assert.equal(skipTransition.mock.callCount(), 1)
  assert.equal(complete.mock.callCount(), 1)
  assert.equal(document.documentElement.dataset.orbit, undefined)
})

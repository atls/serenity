import 'global-jsdom/register'
import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { motion }     from '@serenity/theme/tokens'

import { transition } from '../../motion.js'
for (const orbit of [true, false]) {
  it(`applies the ${orbit ? 'orbit' : 'slider'} palette once and releases the transition`, (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const reduced = new EventTarget()
    const descriptor = Object.getOwnPropertyDescriptor(window, 'matchMedia')
    Object.defineProperty(window, 'matchMedia', { configurable: true, value: () => reduced })
    t.after(() => {
      if (descriptor) Object.defineProperty(window, 'matchMedia', descriptor)
      else Reflect.deleteProperty(window, 'matchMedia')
    })
    const apply = t.mock.fn()
    const complete = t.mock.fn()
    const time = orbit ? motion.orbit.revealAt : motion.orbit.switchAt
    transition('dark', orbit, apply, complete)
    t.mock.timers.tick(time - 1)
    assert.equal(apply.mock.callCount(), 0)
    t.mock.timers.tick(1)
    assert.equal(apply.mock.callCount(), 1)
    t.mock.timers.tick(motion.orbit.duration - time)
    assert.equal(complete.mock.callCount(), 1)
    assert.equal(apply.mock.callCount(), 1)
    assert.equal(document.documentElement.dataset.orbit, undefined)
    const stop = transition('light', orbit, apply, complete)
    stop()
    t.mock.timers.tick(motion.orbit.duration)
    assert.equal(apply.mock.callCount(), 2)
    assert.equal(complete.mock.callCount(), 2)
  })
}

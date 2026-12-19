import 'global-jsdom/register'
import assert           from 'node:assert/strict'
import { it }           from 'node:test'
import { setImmediate } from 'node:timers/promises'

import { motion }       from '@serenity/theme/tokens'

import { observe }      from '../../playback.js'

it('starts on demand, freezes the phase when paused and releases the surface on unmount', async (t) => {
  const canvas = document.createElement('canvas')
  const preference = Object.assign(new window.EventTarget(), {
    matches: true,
    media: '(prefers-reduced-motion: reduce)',
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
  })
  const phases: Array<number> = []
  const surface = {
    draw: (time: number) => {
      phases.push(time)
    },
    palette: t.mock.fn(),
    dispose: t.mock.fn(),
  }
  const load = t.mock.fn(async () => ({ createSurface: () => surface }))
  let next: FrameRequestCallback | undefined
  t.mock.method(globalThis, 'requestAnimationFrame', (callback: FrameRequestCallback) => {
    assert.equal(next, undefined)
    next = callback
    return 1
  })
  t.mock.method(globalThis, 'cancelAnimationFrame', () => {
    next = undefined
  })
  const tick = (time: number) => {
    const draw = next
    assert.ok(draw)
    next = undefined
    draw(time)
  }
  const reduce = (value: boolean) => {
    preference.matches = value
    preference.dispatchEvent(new window.Event('change'))
  }
  const stop = observe(canvas, preference, load)
  assert.equal(load.mock.callCount(), 0)
  reduce(false)
  await setImmediate()
  tick(100)
  tick(100 + motion.wave.duration / 2)
  reduce(true)
  assert.equal(next, undefined)
  reduce(false)
  tick(9000)
  tick(9000 + motion.wave.duration / 2)
  assert.deepEqual(phases, [0, 0.5, 0.5, 0])
  assert.equal(load.mock.callCount(), 1)
  stop()
  assert.equal(next, undefined)
  assert.equal(surface.dispose.mock.callCount(), 1)
  reduce(false)
  assert.equal(load.mock.callCount(), 1)
})

it('does not allocate graphics after unmount while the renderer is loading', async (t) => {
  const canvas = document.createElement('canvas')
  const preference = Object.assign(new window.EventTarget(), {
    matches: false,
    media: '(prefers-reduced-motion: reduce)',
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
  })
  const createSurface = t.mock.fn(() => undefined)
  const stop = observe(canvas, preference, async () => ({ createSurface }))
  stop()
  await setImmediate()
  assert.equal(createSurface.mock.callCount(), 0)
})

import assert                 from 'node:assert/strict'
import { it }                 from 'node:test'

import { Module }             from '@nestjs/common'
import { NestFactory }        from '@nestjs/core'
import { NEVER }              from 'rxjs'

import { ActivityMiddleware } from '../../src/middleware/activity.js'
import { activityLimits }     from '../../src/config.js'

it('does not await Hits and caps concurrent calls without keeping user history', async (t) => {
  const before = process.env.ACTIVITY_MAX_PENDING
  process.env.ACTIVITY_MAX_PENDING = '3'
  t.after(() => {
    if (before === undefined) delete process.env.ACTIVITY_MAX_PENDING
    else process.env.ACTIVITY_MAX_PENDING = before
  })
  const trackActivity = t.mock.fn(() => NEVER)
  @Module({
    providers: [
      ActivityMiddleware,
      { provide: 'HitsService', useValue: { getService: () => ({ trackActivity }) } },
    ],
  })
  class Fixture {}
  const fixture = await NestFactory.createApplicationContext(Fixture, { logger: false })
  t.after(async () => fixture.close())
  const middleware = fixture.get(ActivityMiddleware)
  const next = t.mock.fn()
  middleware.use({ sessionUserId: 'member' }, undefined, next)
  middleware.use({ sessionUserId: 'member' }, undefined, next)
  assert.equal(next.mock.callCount(), 2)
  middleware.use({ sessionUserId: null }, undefined, next)
  assert.equal(trackActivity.mock.callCount(), 2)
  for (let i = 0; i < 100; i += 1) middleware.use({ sessionUserId: String(i) }, undefined, next)
  assert.equal(next.mock.callCount(), 103)
  assert.equal(trackActivity.mock.callCount(), 3)
})

it('rejects invalid limits before accepting requests', () => {
  assert.deepEqual(activityLimits({}), { concurrency: 64, timeoutMs: 2000 })
  assert.throws(() => activityLimits({ ACTIVITY_MAX_PENDING: '-1' }), /ACTIVITY_MAX_PENDING/)
  for (const value of ['0', 'Infinity', '2147483648'])
    assert.throws(() => activityLimits({ ACTIVITY_TIMEOUT_MS: value }), /ACTIVITY_TIMEOUT_MS/)
})

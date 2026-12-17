import assert                 from 'node:assert/strict'
import { it }                 from 'node:test'

import { Module }             from '@nestjs/common'
import { NestFactory }        from '@nestjs/core'
import { NEVER }              from 'rxjs'

import { ActivityMiddleware } from '../../src/middleware/activity.js'

it('does not await Hits or repeat activity while it is in flight', async (t) => {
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
  assert.equal(trackActivity.mock.callCount(), 1)
  for (let i = 0; i < 100; i += 1) middleware.use({ sessionUserId: String(i) }, undefined, next)
  assert.equal(next.mock.callCount(), 102)
  assert.equal(trackActivity.mock.callCount(), 64)
})

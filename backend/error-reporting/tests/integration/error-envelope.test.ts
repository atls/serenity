import 'reflect-metadata'

import type { CallHandler }          from '@nestjs/common'
import type { ExecutionContext }     from '@nestjs/common'

import assert                        from 'node:assert/strict'
import { it }                        from 'node:test'

import { Module }                    from '@nestjs/common'
import { NestFactory }               from '@nestjs/core'
import { ExecutionContextHost }      from '@nestjs/core/helpers/execution-context-host.js'
import { RpcException }              from '@nestjs/microservices'
import { ExpressAdapter }            from '@nestjs/platform-express'
import { captureException }          from '@sentry/node'
import { close }                     from '@sentry/node'
import { createTransport }           from '@sentry/node'
import { flush }                     from '@sentry/node'
import { init }                      from '@sentry/node'
import { firstValueFrom }            from 'rxjs'
import { throwError }                from 'rxjs'

import { InvalidGrpcFieldsError }    from '@protos/common/invalid-grpc-fields'

import { ErrorReportingInterceptor } from '../../src/nest.js'
import { FixtureController }         from './fixtures/fixture.controller.js'
import { reportingDataCollection }   from '../../src/config.js'
import { errorEventFilter }          from '../../src/event.js'
import { privateMarker }             from './fixtures/fixture.controller.js'

const release = 'deadbeef'.repeat(5)

@Module({ controllers: [FixtureController] })
class FixtureModule {}

it('preserves HTTP and RPC failure semantics while delivering only allowlisted event fields', async (t) => {
  const envelopes: Array<string> = []
  init({
    dsn: 'https://0123456789abcdef0123456789abcdef@example.invalid/1',
    defaultIntegrations: false,
    enableRuntimeChannelInjection: false,
    dataCollection: reportingDataCollection,
    sendClientReports: false,
    beforeSend: errorEventFilter('fixture', release),
    transport: (options) =>
      createTransport(options, async ({ body }) => {
        envelopes.push(typeof body === 'string' ? body : new TextDecoder().decode(body))
        return { statusCode: 200 }
      }),
  })
  t.after(async () => {
    await close(1000)
  })

  const app = await NestFactory.create(FixtureModule, new ExpressAdapter(), { logger: false })
  t.after(async () => app.close())
  const interceptor = new ErrorReportingInterceptor()
  app.useGlobalInterceptors(interceptor)
  await app.listen(0, '127.0.0.1')
  const base = await app.getUrl()

  assert.equal((await fetch(`${base}/invalid`)).status, 400)
  assert.equal(
    (
      await fetch(`${base}/unexpected?token=${privateMarker}`, {
        headers: { cookie: privateMarker, authorization: privateMarker },
      })
    ).status,
    500
  )

  const context: ExecutionContext = new ExecutionContextHost([])
  const rpc = async (error: Error) => {
    const handler: CallHandler<unknown> = { handle: () => throwError(() => error) }
    return firstValueFrom(interceptor.intercept(context, handler))
  }
  const invalid = new RpcException({ code: 3, message: privateMarker })
  const invalidFields = new InvalidGrpcFieldsError({ id: privateMarker })
  const unexpected = new RpcException({ code: 13, message: privateMarker })
  await assert.rejects(rpc(invalid), (error) => error === invalid)
  await assert.rejects(rpc(invalidFields), (error) => error === invalidFields)
  await assert.rejects(rpc(unexpected), (error) => error === unexpected)

  captureException(new Error(privateMarker), {
    captureContext: {
      user: { email: privateMarker, ip_address: '127.0.0.1' },
      tags: { unsafe: privateMarker },
      extra: { password: privateMarker },
    },
    attachments: [{ filename: 'private.txt', data: privateMarker }],
  })
  assert.equal(await flush(2000), true)
  assert.equal(envelopes.length, 3)
  for (const envelope of envelopes) {
    assert.ok(!envelope.includes(privateMarker))
    assert.ok(!envelope.includes('private.txt'))
    assert.ok(!envelope.includes('ip_address'))
    const payload: unknown = JSON.parse(envelope.split('\n')[2])
    assert.equal(typeof payload, 'object')
    assert.deepEqual(
      {
        ...(payload as object),
        event_id: undefined,
        timestamp: undefined,
        exception: undefined,
        sdk: undefined,
      },
      {
        event_id: undefined,
        timestamp: undefined,
        exception: undefined,
        sdk: undefined,
        platform: 'javascript',
        level: 'error',
        environment: 'Production',
        release,
        tags: { component: 'fixture' },
      }
    )
  }
})

import { getClient }                 from '@sentry/node'

import { initializeServerReporting } from '../../../src/server.js'

initializeServerReporting('fatal-fixture')

const transport = getClient()?.getTransport()
if (!transport) throw new Error('Expected the reporting transport to be configured')

transport.send = async (envelope) => {
  process.stdout.write(`${JSON.stringify(envelope)}\n`)
  return { statusCode: 200 }
}

if (process.argv[2] === 'rejection') {
  await new Promise<void>(() => {
    Promise.reject(new TypeError('synthetic-fatal-secret'))
  })
} else {
  throw new TypeError('synthetic-fatal-secret')
}

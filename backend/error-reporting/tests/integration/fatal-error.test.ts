import assert            from 'node:assert/strict'
import { execFile }      from 'node:child_process'
import { it }            from 'node:test'
import { fileURLToPath } from 'node:url'

const release = 'deadbeef'.repeat(5)
const fixture = fileURLToPath(new URL('./fixtures/fatal-error.ts', import.meta.url))

for (const kind of ['exception', 'rejection']) {
  it(`reports a fatal ${kind} without exposing its message, and still exits nonzero`, async () => {
    const result = await new Promise<{ code: number | string | null; stdout: string }>((
      resolve
    ) => {
      execFile(
        process.execPath,
        [...process.execArgv, fixture, kind],
        {
          encoding: 'utf8',
          timeout: 10000,
          env: {
            ...process.env,
            NODE_ENV: 'production',
            SENTRY_DSN: 'https://0123456789abcdef0123456789abcdef@example.invalid/1',
            SENTRY_RELEASE: release,
          },
        },
        (error, stdout) => {
          resolve({ code: error?.code ?? null, stdout })
        }
      )
    })

    assert.equal(result.code, 1)
    assert.equal(result.stdout.trim().split('\n').length, 1)
    assert.match(result.stdout, /"value":"Unhandled Serenity error"/)
    assert.match(result.stdout, /"component":"fatal-fixture"/)
    assert.ok(result.stdout.includes(release))
    assert.doesNotMatch(result.stdout, /synthetic-fatal-secret/)
  })
}

import assert                  from 'node:assert/strict'
import { it }                  from 'node:test'

import { readReportingConfig } from '../../config.js'

const release = 'deadbeef'.repeat(5)
const dsn = 'https://0123456789abcdef0123456789abcdef@example.invalid/1'

it('allows only HTTPS public-key DSNs and a full release SHA', () => {
  assert.deepEqual(readReportingConfig(dsn, release), { dsn, release })
  for (const invalid of [
    dsn.replace('https:', 'http:'),
    dsn.replace('@', ':password@'),
    dsn.replace('/1', '/ingestion'),
    `${dsn}?secret=1`,
    `${dsn}#token`,
  ]) {
    assert.equal(readReportingConfig(invalid, release), undefined)
  }
  assert.equal(readReportingConfig(dsn, 'latest'), undefined)
})

import 'reflect-metadata'

import assert             from 'node:assert/strict'
import { randomUUID }     from 'node:crypto'
import { it }             from 'node:test'

import { S3ClientModule } from '@atls/nestjs-s3-client'
import { Test }           from '@nestjs/testing'

import { FileStorage }    from '../../src/services/file-storage.js'

it('signs browser writes and reads and confirms only an existing object', async (t) => {
  if (!process.env.SERENITY_TEST_S3) {
    t.skip('requires an isolated S3 test bucket')
    return
  }

  const app = await Test.createTestingModule({
    imports: [S3ClientModule.register()],
    providers: [FileStorage],
  }).compile()
  t.after(async () => app.close())
  const storage = app.get(FileStorage)
  const key = `${randomUUID()}.txt`
  const contentType = 'text/plain'
  await assert.rejects(storage.confirmUpload(key, contentType))

  const { url, fields } = await storage.createUpload(key, contentType)
  assert.deepEqual(fields, [])
  const upload = await fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': contentType },
    body: 'serenity-s3-fixture',
  })
  assert.equal(upload.status, 200)
  await storage.confirmUpload(key, contentType)
  await assert.rejects(storage.confirmUpload(key, 'image/png'), /content type does not match/)

  const storedUrl = storage.objectUrl(key)
  assert.equal(new URL(storedUrl).search, '')
  const unsigned = await fetch(storedUrl)
  assert.equal(unsigned.ok, false)
  const read = await fetch(await storage.readUrl(key, storedUrl))
  assert.equal(read.status, 200)
  assert.equal(await read.text(), 'serenity-s3-fixture')
})

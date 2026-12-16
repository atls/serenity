import 'reflect-metadata'

import assert          from 'node:assert/strict'
import { randomUUID }  from 'node:crypto'
import { it }          from 'node:test'

import { StorageDisk } from '@nestjs/storage'
import { Test }        from '@nestjs/testing'

import { storage }     from '../../storage.js'
import { bucket }      from '../../storage.js'

it('rejects insecure production endpoints before signing', () => {
  for (const endpoint of [
    'http://storage.example',
    'https://user@storage.example',
    'https://storage.example/?test',
    'https://storage.example/#test',
    'https://storage.example/path',
  ]) {
    assert.throws(() =>
      bucket({
        NODE_ENV: 'production',
        S3_REGION: 'us-east-1',
        FILES_BUCKET: 'files',
        S3_ENDPOINT: endpoint,
        AWS_ACCESS_KEY_ID: randomUUID(),
        AWS_SECRET_ACCESS_KEY: randomUUID(),
      }))
  }
})

it('binds PUT to the media type and signs private reads for fifteen minutes', async () => {
  const disk = bucket({
    NODE_ENV: 'production',
    S3_REGION: 'us-east-1',
    FILES_BUCKET: 'files',
    S3_ENDPOINT: 'https://storage.example',
    AWS_ACCESS_KEY_ID: randomUUID(),
    AWS_SECRET_ACCESS_KEY: randomUUID(),
  })
  const upload = await disk.signedUpload('fixture.png', {
    contentType: 'image/png',
    expiresIn: '15m',
  })
  const url = new URL(upload.url)
  assert.equal(url.pathname, '/files/fixture.png')
  assert.equal(url.searchParams.get('X-Amz-SignedHeaders'), 'content-type;host')
  assert.equal(url.searchParams.get('X-Amz-Expires'), '900')
  const read = new URL(await disk.signedUrl('fixture.png', { expiresIn: '15m' }))
  assert.equal(read.pathname, url.pathname)
  assert.equal(read.searchParams.get('X-Amz-Expires'), '900')
})

it('signs browser writes and reads and confirms only an existing object', async (t) => {
  if (!process.env.SERENITY_TEST_S3) {
    t.skip('requires an isolated S3 test bucket')
    return
  }
  const app = await Test.createTestingModule({ imports: [storage] }).compile()
  t.after(async () => app.close())
  await app.init()
  const disk = app.get(StorageDisk)
  const key = `${randomUUID()}.txt`
  const contentType = 'text/plain'
  await assert.rejects(disk.stat(key))
  const { url, headers, method } = await disk.signedUpload(key, { contentType, expiresIn: '15m' })
  const upload = await fetch(url, { method, headers, body: 'serenity-s3-fixture' })
  assert.equal(upload.status, 200)
  t.after(async () => disk.delete(key))
  assert.equal((await disk.stat(key)).contentType, contentType)
  const unsigned = new URL(url)
  unsigned.search = ''
  assert.equal((await fetch(unsigned)).ok, false)
  const read = await fetch(await disk.signedUrl(key, { expiresIn: '15m' }))
  assert.equal(read.status, 200)
  assert.equal(await read.text(), 'serenity-s3-fixture')
})

import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { uploadImages } from '../../upload.js'

it('keeps order and only sends unconfirmed files on retry', async (t) => {
  const first = new File(['mock'], 'first.png', { type: 'image/png' })
  const second = new File(['mock'], 'second.png', { type: 'image/png' })
  const photos = [first, { id: 'saved', url: '/image' }, second]
  const confirmed = new WeakMap<File, string>()
  const put = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 200 }))
  let offline = true
  const actions = {
    upload: async (name: string) => ({ id: name, url: 'https://example.test/put' }),
    confirm: async (id: string) => id !== second.name || !offline,
  }
  await assert.rejects(uploadImages(photos, actions, confirmed))
  offline = false
  assert.deepEqual(await uploadImages(photos, actions, confirmed), [
    first.name,
    'saved',
    second.name,
  ])
  assert.equal(put.mock.callCount(), 3)
})

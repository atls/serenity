import assert     from 'node:assert/strict'
import { it }     from 'node:test'

import { File }   from '../../file.js'
import { Upload } from '../../upload.js'

it('confirms only the intended content for the original uploader', () => {
  const input = {
    id: 'photo',
    name: 'profile.png',
    url: 'https://files.example.test/photo.png',
    type: 'image/png',
  }
  const upload = new Upload({ ...input, ownerId: 'owner' })
  assert.equal(new Upload({ ...input, ownerId: null }).confirm('owner', input.type), null)
  assert.equal(upload.confirm('another', input.type), null)
  assert.throws(() => upload.confirm('owner', 'image/jpeg'), /content type/)
  const file = upload.confirm('owner', input.type)
  assert.ok(file instanceof File)
  assert.deepEqual({ ...file }, { ...input, version: 1 })
})

import assert          from 'node:assert/strict'
import { it }          from 'node:test'

import { visiblePage } from '../../visible-page.js'

it('counts offsets and lookahead after authorization across empty and partial windows', async () => {
  const candidates = [0, 0, 0, 0, 1, 0, 2, 0, 3, 4]
  const read = async ({ offset, limit }: { offset: number; limit: number }) => {
    const batch = candidates.slice(offset, offset + limit)
    return { scanned: batch.length, visible: batch.filter(Boolean) }
  }
  assert.deepEqual(await visiblePage({ offset: 0, take: 2 }, read), {
    rows: [1, 2],
    pageInfo: { hasNext: true },
  })
  assert.deepEqual(await visiblePage({ offset: 2, take: 2 }, read), {
    rows: [3, 4],
    pageInfo: { hasNext: false },
  })
  assert.deepEqual(await visiblePage({ offset: 4, take: 2 }, read), {
    rows: [],
    pageInfo: { hasNext: false },
  })
  assert.deepEqual(await visiblePage(undefined, read), {
    rows: [1, 2, 3, 4],
    pageInfo: { hasNext: false },
  })
})

import assert        from 'node:assert/strict'
import { it }        from 'node:test'

import { restore }   from '../../worksheet.js'
import { serialize } from '../../worksheet.js'

it('round trips the five questionnaires including partial answers', () => {
  for (const data of [
    { type: 'welding', needToWeld: { fences: true }, task: { repair: false } },
    { type: 'floors', floorArea: '32.5', typeOfFlooring: { laminate: true } },
    { type: 'wallpapering', surfaceArea: '12', preparingWalls: { gypsum: true } },
    {
      type: 'ceilings',
      size: { length: '4', width: '8' },
      ceilingType: { group: 'stretch', type: 'stretchFabric' },
    },
    {
      type: 'home-building',
      houseType: { id: 'brick', name: 'Кирпичный' },
      floorsNumber: 2,
      houseArea: '110',
    },
  ]) {
    const answers = restore(JSON.stringify(data))
    assert.deepEqual(JSON.parse(serialize(answers)), data)
  }
})

it('preserves unanswered drafts and rejects malformed content instead of discarding it', () => {
  assert.equal(serialize(restore('{}')), '{}')
  for (const value of ['[', 'null', '[]', '{"type":"unknown"}', '{"type":"floors","floorArea":42}'])
    assert.throws(() => restore(value))
})

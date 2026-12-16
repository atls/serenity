import assert                    from 'node:assert/strict'
import { it }                    from 'node:test'

import { InvalidWorksheetError } from '../../errors/invalid-worksheet.error.js'
import { worksheet }             from '../../worksheet.js'

it('accepts empty drafts and restores omitted fields for each supported worksheet', () => {
  assert.equal(worksheet('{}'), '{}')
  for (const [type, field] of [
    ['welding', 'needToWeld'],
    ['floors', 'typeOfFlooring'],
    ['wallpapering', 'wallpaperType'],
    ['ceilings', 'size'],
    ['home-building', 'houseType'],
  ]) {
    const result = worksheet(JSON.stringify({ type }))
    assert.equal(worksheet(result), result)
    assert.deepEqual((JSON.parse(result) as Record<string, unknown>)[field], {})
  }
})

it('rejects malformed, unknown and mismatched worksheet fields', () => {
  for (const input of [
    '[',
    'null',
    '[]',
    '{"type":"unknown"}',
    '{"type":"welding","floorArea":"3"}',
    '{"type":"welding","task":{"repair":"yes"}}',
    '{"type":"ceilings","size":{"width":{}}}',
    '{"type":"home-building","floorsNumber":-1}',
    '{"type":"home-building","houseType":{"name":[]}}',
  ]) {
    assert.throws(() => worksheet(input), InvalidWorksheetError)
  }
})

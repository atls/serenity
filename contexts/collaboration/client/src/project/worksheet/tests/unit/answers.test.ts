import assert      from 'node:assert/strict'
import { it }      from 'node:test'

import { answers } from '../../answers.js'

const rows = (data: unknown) =>
  answers(JSON.stringify(data), (message) => String(message.id).split('.').at(-1) ?? '')

it('renders answers from all saved worksheet formats without requiring an entire form', () => {
  const texts = (data: unknown) => rows(data).map((row) => row.text)
  assert.deepEqual(
    texts({ type: 'welding', needToWeld: { fences: true, frameworksCanopies: false } }),
    ['fences']
  )
  assert.deepEqual(
    texts({ type: 'home-building', houseType: { id: 'brick', name: 'Brick' }, floorsNumber: 2 }),
    ['Brick', '2']
  )
  assert.deepEqual(
    texts({ type: 'ceilings', ceilingType: { group: 'stretch' }, size: { length: '4' } }),
    ['stretch', 'length: 4']
  )
  assert.deepEqual(texts({ type: 'floors', typeOfFlooring: { laminate: true } }), ['laminate'])
  assert.deepEqual(texts({ type: 'wallpapering', wallpaperType: { paper: true } }), ['paper'])
})

it('ignores malformed data and does not display unrecognized keys', () => {
  assert.deepEqual(
    answers('{', () => ''),
    []
  )
  for (const data of [
    null,
    [],
    {},
    { type: 'constructor' },
    { type: 'welding', needToWeld: { unknown: true } },
    { type: 'ceilings', size: { width: [] } },
    { type: 'floors', floorArea: {} },
  ]) {
    assert.deepEqual(rows(data), [])
  }
})

it('keeps common choices in display order and ignores missing or invalid values', () => {
  const rowsOf = (type: string) =>
    rows({
      type,
      projectStage: { planning: true },
      requireAdditionally: { cleaning: true, dismantling: true },
      floorsNumber: -5,
    })
  for (const type of ['ceilings', 'home-building', 'welding']) {
    assert.deepEqual(
      rowsOf(type).map((row) => row.text),
      ['planning', 'dismantling, cleaning']
    )
  }
})

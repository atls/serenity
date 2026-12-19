import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'

import assert        from 'node:assert/strict'
import { it }        from 'node:test'

import { fireEvent } from '@testing-library/react'
import { render }    from '@testing-library/react'
import React         from 'react'

const { CategoryFilter } = await import('../../index.js')

it('reports the selected category id after loading the group', async (t) => {
  const selectCategory = t.mock.fn()
  const group = { id: 'group', name: 'Construction', children: [{ id: 'repairs', name: 'Repair' }] }
  const view = render(
    <CategoryFilter
      groups={[group]}
      title='Categories'
      activeCategory=''
      selectCategory={selectCategory}
    />
  )
  t.after(view.unmount)
  fireEvent.click(await view.findByText('Construction'))
  fireEvent.click(view.getByText('Repair'))
  assert.equal(selectCategory.mock.callCount(), 1)
  assert.deepEqual(selectCategory.mock.calls[0].arguments, ['repairs'])
  view.rerender(
    <CategoryFilter
      groups={[group]}
      title='Categories'
      activeCategory='repairs'
      selectCategory={selectCategory}
    />
  )
  const selected = view.getByRole('button', { name: 'Repair' })
  assert.equal(selected.getAttribute('aria-pressed'), 'true')
  fireEvent.click(selected)
  assert.deepEqual(selectCategory.mock.calls[1].arguments, [''])
})

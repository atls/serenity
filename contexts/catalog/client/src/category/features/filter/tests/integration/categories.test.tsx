import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'

import assert                                from 'node:assert/strict'
import { it }                                from 'node:test'

import { MockedProvider }                    from '@apollo/client/testing/react'
import { fireEvent }                         from '@testing-library/react'
import { render }                            from '@testing-library/react'
import React                                 from 'react'

import { ThemeProvider }                     from '@ui/theme'
import { FilterCategoriesDocument as query } from '@serenity/api/serenity/public'
const { CategoryFilter } = await import('../../index.js')

it('reports the selected category id after loading the group', async (t) => {
  const selectCategory = t.mock.fn()
  const group = { id: 'group', name: 'Construction', children: [{ id: 'repairs', name: 'Repair' }] }
  const result = { data: { categoryGroups: { rows: [group] } } }
  const view = render(
    <MockedProvider mocks={[{ request: { query }, result }]}>
      <ThemeProvider>
        <CategoryFilter title='Categories' activeCategory='' selectCategory={selectCategory} />
      </ThemeProvider>
    </MockedProvider>
  )
  t.after(view.unmount)
  fireEvent.click(await view.findByText('Construction'))
  fireEvent.click(view.getByText('Repair'))
  assert.equal(selectCategory.mock.callCount(), 1)
  assert.deepEqual(selectCategory.mock.calls[0].arguments, ['repairs'])
  view.rerender(
    <MockedProvider mocks={[{ request: { query }, result }]}>
      <ThemeProvider>
        <CategoryFilter
          title='Categories'
          activeCategory='repairs'
          selectCategory={selectCategory}
        />
      </ThemeProvider>
    </MockedProvider>
  )
  const selected = view.getByRole('button', { name: 'Repair' })
  assert.equal(selected.getAttribute('aria-pressed'), 'true')
  fireEvent.click(selected)
  assert.deepEqual(selectCategory.mock.calls[1].arguments, [''])
})

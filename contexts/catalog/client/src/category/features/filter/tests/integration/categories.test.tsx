import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { MockedProvider } from '@apollo/client/testing/react'
import { fireEvent }      from '@testing-library/react'
import { render }         from '@testing-library/react'
import React              from 'react'

import { ThemeProvider }  from '@ui/theme'

import { query }          from '../../api/useCategoryGroups.js'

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
})

import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { fireEvent }     from '@testing-library/react'
import { render }        from '@testing-library/react'
import React             from 'react'

import { ThemeProvider } from '@ui/theme'

const { Catalog } = await import('../../view.js')

it('keeps the complete category id when opening the specialist list', (t) => {
  const onClose = t.mock.fn()
  const groups = [{ id: 'group', name: 'Group', children: [{ id: 'a&b', name: 'Category' }] }]
  const view = render(
    <ThemeProvider>
      <Catalog groups={groups} visible onClose={onClose} />
    </ThemeProvider>
  )
  t.after(view.unmount)

  const category = view.getByRole('link', { name: 'Category' })
  assert.equal(category.closest('[overflowy]'), null)
  assert.equal(category.getAttribute('href'), '/specialists?catId=a%26b')
  category.addEventListener('click', (event) => {
    event.preventDefault()
  })
  fireEvent.click(category)
  assert.equal(onClose.mock.callCount(), 1)
})

import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { render }     from '@testing-library/react'
import { createIntl } from 'react-intl'
import React          from 'react'

import { orders }     from '../../../../model/list.js'

const { Results } = await import('../../fragment.js')

it('links only published orders to Site and keeps drafts in the editor', (t) => {
  const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
  const site = 'https://site.example.test'
  const projects = ['draft', 'published'].map((status, i) => ({
    id: `P${i}`,
    name: status,
    status,
    budget: 10,
    description: null,
    replies: [],
  }))
  const data = orders('customer', { me: { id: 'customer', projects } }, { page: 1, status: 'all' })
  const view = render(<Results data={data} site={site} retry='/projects' intl={intl} />)
  t.after(view.unmount)
  assert.equal(view.getByRole('link', { name: /draft/ }).getAttribute('href'), '/projects/P0/edit')
  assert.equal(
    view.getByRole('link', { name: /published/ }).getAttribute('href'),
    'https://site.example.test/projects/P1'
  )
  view.rerender(<Results data={null} site={site} retry='/projects?page=2' intl={intl} />)
  assert.ok(view.getByRole('alert'))
  assert.equal(view.getByRole('link').getAttribute('href'), '/projects?page=2')
  assert.equal(view.queryByText('draft'), null)
})

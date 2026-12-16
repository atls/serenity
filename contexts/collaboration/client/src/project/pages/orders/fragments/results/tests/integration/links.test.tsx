import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'
import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { render }     from '@testing-library/react'
import { createIntl } from 'react-intl'
import React          from 'react'

import { orders }     from '../../../../model/orders.js'
import { selection }  from '../../../../model/orders.js'

const { Results } = await import('../../fragment.js')

it('keeps draft editing and public details separate from proposals for a published order', (t) => {
  const project = {
    id: 'P1',
    name: 'Floor',
    budget: 1200,
    status: 'published',
    description: null,
    replies: [{ id: 'a' }, { id: 'b' }],
  }
  const projects = [project, { ...project, id: 'P2', name: 'Paint', status: 'draft', replies: [] }]
  const data = orders('customer', { me: { id: 'customer', projects } }, selection({}))
  const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
  const view = render(
    <Results data={data} intl={intl} site='https://site.example' retry='/projects' />
  )
  t.after(view.unmount)
  assert.equal(
    view.getByRole('link', { name: /Floor/ }).getAttribute('href'),
    'https://site.example/projects/P1'
  )
  assert.equal(
    view.getByRole('link', { name: '2 отклика' }).getAttribute('href'),
    '/projects/P1/replies'
  )
  assert.equal(view.getByRole('link', { name: /Paint/ }).getAttribute('href'), '/projects/P2/edit')
  assert.ok(!view.container.querySelector('a[href="/projects/P2/replies"]'))
})

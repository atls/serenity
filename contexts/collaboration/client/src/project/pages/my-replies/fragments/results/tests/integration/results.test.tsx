import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'
import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { render }     from '@testing-library/react'
import { createIntl } from 'react-intl'
import React          from 'react'

import { selection }  from '../../../../model/replies.js'
import { replies }    from '../../../../model/replies.js'

const { Results } = await import('../../fragment.js')
const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
const site = 'https://site.example'
const retry = '/replies?status=completed'
const display = (data: ReturnType<typeof replies>) => (
  <Results intl={intl} site={site} retry={retry} data={data} />
)

it('keeps failure separate from the first visit and sends a specialist to available projects', (t) => {
  const view = render(display(null))
  t.after(view.unmount)
  assert.equal(view.getByRole('link', { name: 'Повторить' }).getAttribute('href'), retry)
  view.rerender(display(replies('a', { me: { id: 'a', replies: [] } }, selection({}))))
  assert.ok(!view.queryByRole('alert'))
  assert.equal(
    view.getByRole('link', { name: 'Найти заказ' }).getAttribute('href'),
    `${site}/projects`
  )
})
it('opens the actual reply, displays the last message and does not submit a decision', (t) => {
  const row = {
    id: 'reply',
    status: 'chosen',
    project: { id: 'P1', name: 'Floor', budget: 500, description: null, status: 'selected' },
    discussion: { messages: [{ content: 'First' }, { content: 'Latest' }] },
  }
  const view = render(display(replies('a', { me: { id: 'a', replies: [row] } }, selection({}))))
  t.after(view.unmount)
  assert.ok(view.getByText('Latest'))
  assert.ok(!view.queryByText('First'))
  assert.equal(
    view.getByRole('link', { name: /Ответить на предложение/ }).getAttribute('href'),
    `${site}/projects/P1#reply-reply`
  )
  assert.ok(!view.queryByRole('button'))
})

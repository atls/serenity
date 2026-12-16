import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { render }     from '@testing-library/react'
import { createIntl } from 'react-intl'
import React          from 'react'

const { Proposals } = await import('../../fragment.js')
const intl = createIntl({ locale: 'ru', defaultLocale: 'ru' })
const site = 'https://site.example'
const retry = '/projects/P1/replies'
const offer = (id: string, name: string, status: string, works: number) => ({
  id,
  status,
  proposal: `Proposal from ${name}`,
  author: { id, name, works, photo: null },
})
const replies = [offer('first', 'Alex', 'candidate', 1), offer('second', 'Jordan', 'new', 0)]
const project = { id: 'P1', name: 'Floor', status: 'published', replies }
it('links each author to their own profile and portfolio without ratings or reviews', (t) => {
  const page = <Proposals project={project} site={site} retry={retry} intl={intl} />
  const view = render(page)
  t.after(view.unmount)
  view.rerender(page)
  assert.equal(view.getAllByRole('listitem').length, 2)
  assert.equal(
    view.getByRole('link', { name: 'Alex' }).getAttribute('href'),
    'https://site.example/specialists/first'
  )
  assert.equal(
    view.getByRole('link', { name: /Портфолио/ }).getAttribute('href'),
    'https://site.example/specialists/first#portfolio'
  )
  assert.equal(
    view.getByRole('link', { name: 'Jordan' }).getAttribute('href'),
    'https://site.example/specialists/second'
  )
  assert.ok(view.getByText('В списке кандидатов'))
  assert.ok(view.getByText('Новый отклик'))
  assert.ok(view.getByText('Proposal from Jordan'))
  assert.doesNotMatch(view.container.textContent, /рейтинг|отзыв/i)
})
it('shows a real empty project separately from a failed response', (t) => {
  const view = render(
    <Proposals project={{ ...project, replies: [] }} site={site} retry={retry} intl={intl} />
  )
  t.after(view.unmount)
  assert.ok(view.getByText('Откликов пока нет'))
  view.rerender(<Proposals project={null} site={site} retry={retry} intl={intl} />)
  assert.ok(view.getByRole('alert'))
  assert.equal(view.getByRole('link', { name: 'Повторить' }).getAttribute('href'), retry)
  assert.ok(!view.queryByText('Откликов пока нет'))
})

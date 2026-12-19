import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'

import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { fireEvent }    from '@testing-library/react'
import { render }       from '@testing-library/react'
import { waitFor }      from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import React            from 'react'

import { Navigation }   from '@serenity/ui/tests/navigation'

const { SpecialistsPage } = await import('@collaboration/client/specialist/list')

it('keeps the specialisation and unrelated URL parameters when clearing the specialist search', async (t) => {
  const routes: Array<string> = []
  const group = { id: 'group', name: 'Construction', children: [{ id: 'wood', name: 'Wood' }] }
  const view = render(
    <Navigation url='/specialists?q=floor&catId=repairs&sort=new' routes={routes}>
      <IntlProvider locale='ru' defaultLocale='ru'>
        <SpecialistsPage items={[]} failed={false} groups={[group]} loginUrl={(path) => path} />
      </IntlProvider>
    </Navigation>
  )
  t.after(view.unmount)
  const input = view.getByRole('searchbox')
  assert.equal(view.getByDisplayValue('floor'), input)
  fireEvent.click(await view.findByText('Construction'))
  fireEvent.click(view.getByText('Wood'))
  await waitFor(() => {
    assert.equal(routes.at(-1), '/specialists?q=floor&catId=wood&sort=new')
  })
  fireEvent.change(input, { target: { value: '' } })
  await waitFor(() => {
    assert.equal(routes.at(-1), '/specialists?catId=wood&sort=new')
  })
  assert.equal(routes.length, 2)
  const url = new URL(routes[1], 'https://example.test')
  assert.equal(url.pathname, '/specialists')
  assert.deepEqual(Object.fromEntries(url.searchParams), { catId: 'wood', sort: 'new' })
  fireEvent.click(await view.findByRole('button', { name: 'Сбросить фильтры' }))
  await waitFor(() => {
    assert.equal(routes.at(-1), '/specialists?sort=new')
  })
  assert.equal(routes.length, 3)
  assert.equal(routes[2], `${url.pathname}?sort=new`)
})

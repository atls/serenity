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

const { ProjectsPage } = await import('../../index.js')

it('keeps the category and unrelated URL parameters when clearing the project search', async (t) => {
  const routes: Array<string> = []
  const group = { id: 'group', name: 'Construction', children: [{ id: 'wood', name: 'Wood' }] }
  const view = render(
    <Navigation url='/projects?q=floor&catId=repairs&sort=new' routes={routes}>
      <IntlProvider locale='ru' defaultLocale='ru'>
        <ProjectsPage items={[]} failed={false} groups={[group]} />
      </IntlProvider>
    </Navigation>
  )
  t.after(view.unmount)
  const input = view.getByRole('searchbox')
  assert.equal(view.getByDisplayValue('floor'), input)
  fireEvent.click(await view.findByText('Construction'))
  fireEvent.click(view.getByText('Wood'))
  await waitFor(() => {
    assert.equal(routes.at(-1), '/projects?q=floor&catId=wood&sort=new')
  })
  fireEvent.change(input, { target: { value: '' } })
  await waitFor(() => {
    assert.equal(routes.at(-1), '/projects?catId=wood&sort=new')
  })
  assert.equal(routes.length, 2)
  const url = new URL(routes[1], 'https://example.test')
  assert.equal(url.pathname, '/projects')
  assert.deepEqual(Object.fromEntries(url.searchParams), { catId: 'wood', sort: 'new' })
  fireEvent.click(await view.findByRole('button', { name: 'Сбросить фильтры' }))
  await waitFor(() => {
    assert.equal(routes.at(-1), '/projects?sort=new')
  })
  assert.equal(routes.length, 3)
  assert.equal(routes[2], `${url.pathname}?sort=new`)
})
